const MaintenanceLog = require('../models/MaintenanceLog');
const Equipment = require('../models/Equipment');

// @desc    Create maintenance log
// @route   POST /api/maintenance
// @access  Private
const createMaintenanceLog = async (req, res) => {
  try {
    const { equipment, maintenanceDate, notes, performedBy } = req.body;

    // Check if equipment exists and belongs to user
    const equipmentDoc = await Equipment.findOne({
      _id: equipment,
      createdBy: req.user.id,
    });

    if (!equipmentDoc) {
      return res.status(404).json({
        success: false,
        message: 'Equipment not found',
      });
    }

    // Create maintenance log
    const maintenanceLog = await MaintenanceLog.create({
      equipment,
      maintenanceDate,
      notes,
      performedBy,
      createdBy: req.user.id,
    });

    // Update equipment status and last cleaned date
    equipmentDoc.status = 'Active';
    equipmentDoc.lastCleanedDate = maintenanceDate;
    await equipmentDoc.save();

    const populatedLog = await maintenanceLog.populate('equipment', 'name');

    res.status(201).json({
      success: true,
      data: populatedLog,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get maintenance logs for equipment
// @route   GET /api/equipment/:id/maintenance
// @access  Private
const getMaintenanceLogs = async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;

    // Check if equipment exists and belongs to user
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

    // Pagination
    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const skip = (pageNum - 1) * limitNum;

    // Get maintenance logs
    const logs = await MaintenanceLog.find({ equipment: req.params.id })
      .populate('equipment', 'name')
      .sort({ maintenanceDate: -1 })
      .skip(skip)
      .limit(limitNum);

    const total = await MaintenanceLog.countDocuments({ equipment: req.params.id });

    res.status(200).json({
      success: true,
      data: logs,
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

module.exports = {
  createMaintenanceLog,
  getMaintenanceLogs,
};