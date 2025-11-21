const express = require('express');
const router = express.Router();
const { validateToken, validatePermission } = require('../middlewares/validation');
const { getAttendance, markAttendance } = require('../controllers/attendanceController');

router.get('/',validateToken, validatePermission(["attendance:read"]), getAttendance);
router.post('/mark',validateToken, validatePermission(["attendance:mark"]), markAttendance);

module.exports = router;
