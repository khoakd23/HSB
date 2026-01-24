import Warehouse from '../models/Warehouse.js';

export const getAllWarehouses = async (req, res) => {
  try {
    const warehouses = await Warehouse.find().populate('menuItem');
    res.json(warehouses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getWarehouseById = async (req, res) => {
  try {
    const warehouse = await Warehouse.findById(req.params.id).populate('menuItem');
    if (!warehouse) {
      return res.status(404).json({ message: 'Warehouse not found' });
    }
    res.json(warehouse);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createWarehouse = async (req, res) => {
  try {
    const { menuItem, region, quantity, minQuantity, location, isInfinite, status } = req.body;

    const warehouse = new Warehouse({
      menuItem,
      region: region || 'all',
      quantity,
      minQuantity,
      location,
      isInfinite,
      status
    });

    await warehouse.save();
    await warehouse.populate('menuItem');
    res.status(201).json({ message: 'Warehouse created successfully', warehouse });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateWarehouse = async (req, res) => {
  try {
    const warehouse = await Warehouse.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updatedAt: new Date() },
      { new: true, runValidators: true }
    ).populate('menuItem');

    if (!warehouse) {
      return res.status(404).json({ message: 'Warehouse not found' });
    }

    res.json({ message: 'Warehouse updated successfully', warehouse });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const restockWarehouse = async (req, res) => {
  try {
    const { quantity } = req.body;

    const warehouse = await Warehouse.findById(req.params.id);
    if (!warehouse) {
      return res.status(404).json({ message: 'Warehouse not found' });
    }

    warehouse.quantity += quantity;
    warehouse.lastRestockDate = new Date();
    await warehouse.save();
    await warehouse.populate('menuItem');

    res.json({ message: 'Warehouse restocked successfully', warehouse });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteWarehouse = async (req, res) => {
  try {
    const warehouse = await Warehouse.findByIdAndDelete(req.params.id);

    if (!warehouse) {
      return res.status(404).json({ message: 'Warehouse not found' });
    }

    res.json({ message: 'Warehouse deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
