const express = require('express');
const router = express.Router();
const {
  createMaintenanceLog,
  getMaintenanceLogs,
} = require('../controllers/maintenanceController');
const { protect } = require('../middleware/auth');

router.use(protect); // All routes require authentication

router.post('/', createMaintenanceLog);
router.get('/equipment/:id/maintenance', getMaintenanceLogs);

module.exports = router;