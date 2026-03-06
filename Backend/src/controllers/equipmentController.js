const Equipment = require('../models/Equipment');
const EquipmentType = require('../models/EquipmentType');
const MaintenanceLog = require('../models/MaintenanceLog');
const mongoose = require('mongoose');

// Helper function to check last cleaned date constraint
const checkLastCleanedConstraint = async (status, lastCleanedDate) => {
  if (status === 'Active') {
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    
    if (new Date(lastCleanedDate) < thirtyDaysAgo) {
      throw new Error('Equipment cannot be marked as Active if last cleaned date is older than 30 days');
    }
  }
  return true;
};

// @desc    Get all equipment with filtering, sorting, pagination
// @route   GET /api/equipment
// @access  Private
const getEquipment = async (req, res) => {
  try {
    const { 
      status, 
      search, 
      sortBy = 'createdAt', 
      sortOrder = 'desc',
      page = 1, 
      limit = 10 
    } = req.query;

    // Build query
    let query = { createdBy: req.user.id };
    
    if (status) {
      query.status = status;
    }
    
    if (search) {
      query.$text = { $search: search };
    }

    // Pagination
    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const skip = (pageNum - 1) * limitNum;

    // Get equipment with populated type
    const equipment = await Equipment.find(query)
      .populate('type', 'name')
      .sort({ [sortBy]: sortOrder === 'desc' ? -1 : 1 })
      .skip(skip)
      .limit(limitNum);

    // Get total count
    const total = await Equipment.countDocuments(query);

    res.status(200).json({
      success: true,
      data: equipment,
      pagination: {
        page: pageNum,
        limit: limitNum,
        total,
        pages: Math.ceil(total / limitNum),
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get single equipment
// @route   GET /api/equipment/:id
// @access  Private
const getEquipmentById = async (req, res) => {
  try {
    const equipment = await Equipment.findOne({
      _id: req.params.id,
      createdBy: req.user.id,
    }).populate('type', 'name');

    if (!equipment) {
      return res.status(404).json({
        success: false,
        message: 'Equipment not found',
      });
    }

    res.status(200).json({
      success: true,
      data: equipment,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Create equipment
// @route   POST /api/equipment
// @access  Private
const createEquipment = async (req, res) => {
  try {
    const { name, type, status, lastCleanedDate } = req.body;

    // Check last cleaned date constraint
    await checkLastCleanedConstraint(status, lastCleanedDate);

    // Verify equipment type exists
    const equipmentType = await EquipmentType.findById(type);
    if (!equipmentType) {
      return res.status(400).json({
        success: false,
        message: 'Invalid equipment type',
      });
    }

    // Create equipment
    const equipment = await Equipment.create({
      name,
      type,
      status,
      lastCleanedDate,
      createdBy: req.user.id,
    });

    const populatedEquipment = await equipment.populate('type', 'name');

    res.status(201).json({
      success: true,
      data: populatedEquipment,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Update equipment
// @route   PUT /api/equipment/:id
// @access  Private
const updateEquipment = async (req, res) => {
  try {
    let equipment = await Equipment.findOne({
      _id: req.params.id,
      createdBy: req.user.id,
    });

    if (!equipment) {
      return res.status(404).json({
        success: false,
        message: 'Equipment not found',
      });
    }

    const { status, lastCleanedDate } = req.body;

    // Check last cleaned date constraint
    await checkLastCleanedConstraint(
      status || equipment.status,
      lastCleanedDate || equipment.lastCleanedDate
    );

    // Update equipment
    equipment = await Equipment.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    ).populate('type', 'name');

    res.status(200).json({
      success: true,
      data: equipment,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Delete equipment
// @route   DELETE /api/equipment/:id
// @access  Private
const deleteEquipment = async (req, res) => {
  try {
    const equipment = await Equipment.findOne({
      _id: req.params.id,
      createdBy: req.user.id,
    });

    if (!equipment) {
      return res.status(404).json({
        success: false,
        message: 'Equipment not found',
      });
    }

    // Delete associated maintenance logs
    await MaintenanceLog.deleteMany({ equipment: req.params.id });

    // Delete equipment
    await equipment.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Equipment deleted successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getEquipment,
  getEquipmentById,
  createEquipment,
  updateEquipment,
  deleteEquipment,
};