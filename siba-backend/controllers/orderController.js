import Order from "../models/Order.js";
import Warehouse from "../models/Warehouse.js";
import Menu from "../models/Menu.js";
import jwt from "jsonwebtoken";

const generateOrderNumber = () => {
  return "ORD-" + Date.now();
};

export const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find().populate("items.menuItem");
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getOrderById = async (req, res) => {
  try {
    const { id } = req.params;
    const cleanId = id.trim();

    // Check if id is a valid ObjectId, otherwise search by orderNumber
    let query = {};
    if (cleanId.match(/^[0-9a-fA-F]{24}$/)) {
      query = { _id: cleanId };
    } else {
      // Case-insensitive exact match search for orderNumber
      query = { orderNumber: { $regex: `^${cleanId}$`, $options: "i" } };
    }

    const order = await Order.findOne(query).populate("items.menuItem");

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getMyOrders = async (req, res) => {
  try {
    const userId = req.user.id; // From authMiddleware
    const orders = await Order.find({ customer: userId })
      .sort({ createdAt: -1 })
      .populate("items.menuItem");
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

import { sendOrderEmail } from "../services/emailService.js";

export const createOrder = async (req, res) => {
  try {
    const {
      items,
      customerName,
      customerPhone,
      customerEmail,
      paymentMethod,
      notes,
      location,
      shippingType,
      shippingFee,
      totalAmount: totalFromClient,
    } = req.body;

    // Check for optional customer auth
    let customerId = null;
    const token = req.headers.authorization?.split(" ")[1];
    if (token) {
      try {
        const decoded = jwt.verify(
          token,
          process.env.JWT_SECRET || "your_jwt_secret_key_here",
        );
        customerId = decoded.id;
      } catch (err) {
        // Token invalid/expired - treat as guest
        console.log("Token invalid for order creation, proceeding as guest");
      }
    }

    if (!items || items.length === 0) {
      return res.status(400).json({ message: "Order must contain items" });
    }

    // 1. CHECK STOCK AVAILABILITY (Regional validation)
    for (const item of items) {
      // Find the menu item to get its region
      const menuItem = await Menu.findById(item.menuItem);
      const targetRegion = menuItem?.region || "all";

      // Find warehouses with this item that are not discontinued and match the region
      const warehouses = await Warehouse.find({
        menuItem: item.menuItem,
        status: "active",
        region: { $in: [targetRegion, "all"] },
      });

      const hasInfiniteStock = warehouses.some((w) => w.isInfinite);
      const totalStock = warehouses.reduce((acc, w) => acc + w.quantity, 0);

      if (!hasInfiniteStock && totalStock < item.quantity) {
        return res.status(400).json({
          message: `Món hàng này không đủ số lượng tại khu vực ${targetRegion}: ${item.quantity} (Còn lại: ${totalStock})`,
        });
      }

      // If all warehouses for this region are discontinued
      const allWarehouses = await Warehouse.find({
        menuItem: item.menuItem,
        region: { $in: [targetRegion, "all"] },
      });
      if (
        allWarehouses.length > 0 &&
        allWarehouses.every((w) => w.status === "discontinued")
      ) {
        return res.status(400).json({
          message: `Món hàng này hiện đã ngừng kinh doanh tại khu vực này.`,
        });
      }
    }

    // 2. CALCULATE SUBTOTAL & PREPARE ITEMS
    let subtotal = 0;
    const orderItems = [];

    for (const item of items) {
      const price = item.price;
      subtotal += price * item.quantity;

      orderItems.push({
        menuItem: item.menuItem,
        quantity: item.quantity,
        price,
      });
    }

    // Determine shipping fee (pickup => 0)
    const shippingFeeNum =
      shippingType === "pickup" ? 0 : parseInt(shippingFee) || 0;

    // final total: prefer client-calculated total if provided, otherwise compute
    const finalTotal =
      typeof totalFromClient !== "undefined"
        ? totalFromClient
        : subtotal + shippingFeeNum;

    const order = new Order({
      orderNumber: generateOrderNumber(),
      items: orderItems,
      totalAmount: finalTotal,
      shippingType: shippingType || "delivery",
      shippingFee: shippingFeeNum,
      location: location || "",
      customerName,
      customerPhone,
      customerEmail,
      customer: customerId,
      paymentMethod,
      paymentStatus: paymentMethod === "momo" ? "paid" : "unpaid",
      notes,
    });

    await order.save();

    // 3. DECREMENT STOCK (Regional awareness)
    for (const item of items) {
      const menuItem = await Menu.findById(item.menuItem);
      const targetRegion = menuItem?.region || "all";

      let remainingToDeduct = item.quantity;

      const warehouses = await Warehouse.find({
        menuItem: item.menuItem,
        status: "active",
        region: { $in: [targetRegion, "all"] },
      }).sort({ isInfinite: 1, quantity: -1 }); // Non-infinite first, then largest stock

      for (const warehouse of warehouses) {
        if (remainingToDeduct <= 0) break;
        if (warehouse.isInfinite) {
          remainingToDeduct = 0; // Stop deducting, infinite supply
          break;
        }

        const deductAmount = Math.min(warehouse.quantity, remainingToDeduct);
        warehouse.quantity -= deductAmount;
        await warehouse.save();
        remainingToDeduct -= deductAmount;
      }
    }

    // 4. SEND EMAIL
    await order.populate("items.menuItem");
    sendOrderEmail(order); // Fire and forget (don't wait for email response to block user)

    res.status(201).json({ message: "Order created successfully", order });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Helper to restore stock when order is cancelled/returned/deleted
const restoreStock = async (order) => {
  for (const item of order.items) {
    const menuItem = item.menuItem;
    const targetRegion = menuItem?.region || "all";

    const warehouse = await Warehouse.findOne({
      menuItem: menuItem._id || menuItem,
      region: targetRegion,
      status: "active",
      isInfinite: false,
    });

    if (warehouse) {
      warehouse.quantity += item.quantity;
      await warehouse.save();
    }
  }
};

export const updateOrderStatus = async (req, res) => {
  try {
    const { status, notes } = req.body;

    const oldOrder = await Order.findById(req.params.id);
    if (!oldOrder) {
      return res.status(404).json({ message: "Order not found" });
    }

    // 1. If transitioning TO cancelled/returned from a non-cancelled state -> RESTORE STOCK
    const isNowCancelled = status === "cancelled" || status === "returned";
    const wasAlreadyCancelled =
      oldOrder.status === "cancelled" || oldOrder.status === "returned";

    if (isNowCancelled && !wasAlreadyCancelled) {
      await restoreStock(oldOrder);
    }

    // 2. If status is completed -> Auto MARK AS PAID
    const updateData = { status, updatedAt: new Date() };
    if (status === "completed") {
      updateData.paymentStatus = "paid";
    }
    if (notes) {
      updateData.notes = notes;
    }

    const order = await Order.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true,
    }).populate("items.menuItem");

    res.json({ message: "Order status updated successfully", order });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updatePaymentStatus = async (req, res) => {
  try {
    const { paymentStatus } = req.body;

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { paymentStatus, updatedAt: new Date() },
      { new: true, runValidators: true },
    ).populate("items.menuItem");

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    res.json({ message: "Payment status updated successfully", order });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    // If order is deleted BEFORE being cancelled/returned/completed -> RESTORE STOCK
    const isInactive =
      order.status === "cancelled" ||
      order.status === "returned" ||
      order.status === "completed";
    if (!isInactive) {
      await restoreStock(order);
    }

    await Order.findByIdAndDelete(req.params.id);
    res.json({ message: "Order deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
