const express = require('express');
const router = express.Router();
const { login, currentUser } = require('../controllers/authController');
const {validateToken} = require('../middlewares/validation');

router.route("/login").post( login );
router.route("/me").get(validateToken, currentUser );

module.exports = router;