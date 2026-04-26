const Cloth = require('../models/Cloth');

// @desc    Get all clothes with optional filters
// @route   GET /api/clothes
// @access  Public
const getClothes = async (req, res) => {
  try {
    const { category, size, minPrice, maxPrice, search, availability } = req.query;
    const query = {};

    if (category) query.category = category;
    if (size) query.size = size;
    if (availability !== undefined) query.availability = availability === 'true';
    if (minPrice || maxPrice) {
      query.pricePerDay = {};
      if (minPrice) query.pricePerDay.$gte = Number(minPrice);
      if (maxPrice) query.pricePerDay.$lte = Number(maxPrice);
    }
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { brand: { $regex: search, $options: 'i' } },
      ];
    }

    const clothes = await Cloth.find(query).sort({ createdAt: -1 });
    res.json({ success: true, count: clothes.length, clothes });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single cloth by ID
// @route   GET /api/clothes/:id
// @access  Public
const getClothById = async (req, res) => {
  try {
    const cloth = await Cloth.findById(req.params.id);
    if (!cloth) return res.status(404).json({ message: 'Item not found' });
    res.json({ success: true, cloth });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create new cloth item
// @route   POST /api/clothes
// @access  Admin
const createCloth = async (req, res) => {
  try {
    const clothData = { ...req.body };
    if (req.file) {
      clothData.imageUrl = `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`;
    }
    const cloth = await Cloth.create(clothData);
    res.status(201).json({ success: true, cloth });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Update cloth item
// @route   PUT /api/clothes/:id
// @access  Admin
const updateCloth = async (req, res) => {
  try {
    const clothData = { ...req.body };
    if (req.file) {
      clothData.imageUrl = `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`;
    }
    const cloth = await Cloth.findByIdAndUpdate(req.params.id, clothData, {
      new: true,
      runValidators: true,
    });
    if (!cloth) return res.status(404).json({ message: 'Item not found' });
    res.json({ success: true, cloth });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Delete cloth item
// @route   DELETE /api/clothes/:id
// @access  Admin
const deleteCloth = async (req, res) => {
  try {
    const cloth = await Cloth.findByIdAndDelete(req.params.id);
    if (!cloth) return res.status(404).json({ message: 'Item not found' });
    res.json({ success: true, message: 'Item deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getClothes, getClothById, createCloth, updateCloth, deleteCloth };
