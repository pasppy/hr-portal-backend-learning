const {ApiError} = require('../middlewares/errorHandler');
const LeaveRequest = require('../models/LeaveRequest');

// @desc create leave request
// @route POST /api/leaves
// @access private 
const createLeave = async(req, res, next) => {
    try {
        const { startDate, endDate, reason } = req.body;
        if (!startDate || !endDate || !reason) {
            console.log('All fields are required' );
            throw new ApiError(401, 'All fields are required');
        }

        const leaveRequest = await LeaveRequest.create({
            userId: req.user.userId,
            startDate,
            endDate,
            reason,
        });

        if (!leaveRequest) {
            console.log('Failed to create leave request');
            throw new ApiError(500, 'Failed to create leave request');
        }

        res.status(200).json({ message: 'Leave request created successfully', leaveRequest });
    } catch (error) {
        next(error);
    }
};

// @desc get all leave requests
// @route GET /api/leaves
// @access private 
const getLeaveRequest = async(req, res, next) => {
    try {

        let leaveRequests;
        if(req.user.role === 'employee') {
            leaveRequests = await LeaveRequest.find({ userId: req.user.userId }).populate('userId', 'name email');   
        }else{
            leaveRequests = await LeaveRequest.find().populate('userId', 'name email');
        }
        if (leaveRequests.length === 0) {
            console.log('No leave requests found');
            throw new ApiError(404, 'No leave requests found');
        }

        res.status(200).json({ leaveRequests });
    } catch (error) {
        next(error);
    }
};

// @desc approve or reject leave request
// @route PUT /api/leaves/:id
// @access private 
const approveOrRejectLeave = async(req, res, next) => {
    try {
        const {approveOrRejectLeave} = req.body;
        if(!approveOrRejectLeave){
            console.log('Approval status is required');
            throw new ApiError(401, 'Approval status is required');
        }

        const leaveReq = await LeaveRequest.findById(req.params.id);
        if(!leaveReq){
            console.log('Leave request not found');
            throw new ApiError(404, 'Leave request not found');
        };

        // logic to approve or reject leave request
        leaveReq.status = approveOrRejectLeave;
        if(approveOrRejectLeave === 'approved'){
            leaveReq.approvedOrRejectedBy = req.user.userId;
        }
        leaveReq.approvedOrRejectedAt = new Date();
        await leaveReq.save();

        res.status(200).json({ message: `Leave request ${approveOrRejectLeave} successfully`, leaveReq });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    createLeave,
    getLeaveRequest,
    approveOrRejectLeave
};