const express = require('express');
const router = express.Router();
const { getAllUsers, createUser, editUser, removeUser, modifyPermission } = require('../controllers/usersController');
const { validateToken, validateAdmin } = require('../middlewares/validation');

// validateToken middlewares
router.use(validateToken, validateAdmin)

// all admin only routes
router.route("/").get( getAllUsers ).post( createUser );
router.route("/:id").put( editUser ).delete( removeUser );
router.route("/:id/permissions").put( modifyPermission );

module.exports = router;