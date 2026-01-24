import Menu from "../models/Menu.js";
import Warehouse from "../models/Warehouse.js";

export const getAllMenus = async (req, res) => {
  try {
    const menus = await Menu.find();
    res.json(menus);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getMenuById = async (req, res) => {
  try {
    const menu = await Menu.findById(req.params.id);
    if (!menu) {
      return res.status(404).json({ message: "Menu not found" });
    }
    res.json(menu);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createMenu = async (req, res) => {
  try {
    const {
      name,
      description,
      category,
      price,
      image,
      region,
      options,
      toppings,
      quantity,
    } = req.body;

    let imagePath = image; // Default to provided image URL

    // If a file was uploaded, use the uploaded file path
    if (req.file) {
      imagePath = `/uploads/menus/${req.file.filename}`;
    }

    const menu = new Menu({
      name,
      description,
      category,
      price,
      image: imagePath,
      region,
      options: options ? JSON.parse(options) : [],
      toppings: toppings ? JSON.parse(toppings) : [],
    });

    await menu.save();

    // If initial quantity is provided, create a warehouse entry for the menu's region
    if (quantity !== undefined && quantity !== null) {
      const warehouse = new Warehouse({
        menuItem: menu._id,
        region: region || "all",
        quantity: parseInt(quantity) || 0,
        location: "Kho mặc định",
      });
      await warehouse.save();
    }

    res.status(201).json({ message: "Menu created successfully", menu });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateMenu = async (req, res) => {
  try {
    const menu = await Menu.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!menu) {
      return res.status(404).json({ message: "Menu not found" });
    }

    res.json({ message: "Menu updated successfully", menu });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteMenu = async (req, res) => {
  try {
    const menu = await Menu.findByIdAndDelete(req.params.id);

    if (!menu) {
      return res.status(404).json({ message: "Menu not found" });
    }

    res.json({ message: "Menu deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
