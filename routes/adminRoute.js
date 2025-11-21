const express = require('express');
const router = express.Router();
const { createAdmin, adminLogin } = require('../controllers/adminController');
const { validateToken, validateAdmin } = require('../middlewares/validation');


router.route("/").post(validateToken, validateAdmin, createAdmin );
router.route("/login").post( adminLogin );

module.exports = router;