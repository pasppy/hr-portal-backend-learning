const express = require('express');
const router = express.Router();
const { getLeaveRequest, createLeave, approveOrRejectLeave } = require('../controllers/leavesController');
const { validateToken, validatePermission } = require('../middlewares/validation');

router.route("/")
.get( validateToken, validatePermission(["leave:read"]), getLeaveRequest )
.post( validateToken, validatePermission(["leave:create"]), createLeave ); 

router.route("/:id").put( validateToken, validatePermission(["leave:approveOrReject"]), approveOrRejectLeave );

module.exports = router;