import Item from '../models/Item.js';

// @desc    Get all items
// @route   GET /api/items
// @access  Public
export const getItems = async (req, res) => {
  try {
    const items = await Item.find().sort({ createdAt: -1 });
    res.status(200).json(items);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create an item
// @route   POST /api/items
// @access  Public
export const createItem = async (req, res) => {
  const { name, description, priority } = req.body;

  if (!name) {
    return res.status(400).json({ message: 'Name is required' });
  }

  try {
    const newItem = await Item.create({
      name,
      description,
      priority,
    });
    res.status(201).json(newItem);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update an item
// @route   PUT /api/items/:id
// @access  Public
export const updateItem = async (req, res) => {
  const { id } = req.params;
  const { name, description, priority, isCompleted } = req.body;

  try {
    const item = await Item.findById(id);

    if (!item) {
      return res.status(404).json({ message: 'Item not found' });
    }

    item.name = name !== undefined ? name : item.name;
    item.description = description !== undefined ? description : item.description;
    item.priority = priority !== undefined ? priority : item.priority;
    item.isCompleted = isCompleted !== undefined ? isCompleted : item.isCompleted;

    const updatedItem = await item.save();
    res.status(200).json(updatedItem);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete an item
// @route   DELETE /api/items/:id
// @access  Public
export const deleteItem = async (req, res) => {
  const { id } = req.params;

  try {
    const item = await Item.findById(id);

    if (!item) {
      return res.status(404).json({ message: 'Item not found' });
    }

    await Item.deleteOne({ _id: id });
    res.status(200).json({ message: 'Item removed successfully', id });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
