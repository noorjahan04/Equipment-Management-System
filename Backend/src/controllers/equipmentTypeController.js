const EquipmentType = require('../models/EquipmentType');

// @desc    Get all equipment types
// @route   GET /api/equipment-types
// @access  Private
const getEquipmentTypes = async (req, res) => {
  try {
    const types = await EquipmentType.find().sort({ name: 1 });
    res.status(200).json({
      success: true,
      data: types,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Create equipment type
// @route   POST /api/equipment-types
// @access  Private
const createEquipmentType = async (req, res) => {
  try {
    const { name, description } = req.body;
    
    const type = await EquipmentType.create({
      name,
      description,
    });

    res.status(201).json({
      success: true,
      data: type,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getEquipmentTypes,
  createEquipmentType,
};