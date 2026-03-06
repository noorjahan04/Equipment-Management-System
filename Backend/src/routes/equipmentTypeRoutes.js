const express = require('express');
const router = express.Router();
const {
  getEquipmentTypes,
  createEquipmentType,
} = require('../controllers/equipmentTypeController');
const { protect } = require('../middleware/auth');

router.use(protect);

router.route('/')
  .get(getEquipmentTypes)
  .post(createEquipmentType);

module.exports = router;