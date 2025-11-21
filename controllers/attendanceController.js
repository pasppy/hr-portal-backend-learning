const Attendance = require('../models/Attendance');
const {ApiError} = require('../middlewares/errorHandler');


// @desc get attendance records
// @route GET /api/attendance
// @access private 
const getAttendance = async(req, res, next) => {
    try {
        let attendanceRecords;
        if(req.user.role == 'employee') {
            console.log(req.user);
            
            attendanceRecords = await Attendance.find({userId: req.user.userId}).populate('userId', 'name email');
        }else{
            attendanceRecords = await Attendance.aggregate([
                {$group:{_id:{ $dateTrunc: { date: "$date", unit: "day", timezone: "Asia/Kolkata" }}, total:{$sum:1}, records:{$push:"$$ROOT"}}},
                {$project: {date: { $dateToString: { date: "$_id", format: "%Y-%m-%d", timezone: "Asia/Kolkata" } },total: 1,records: 1,_id: 0}},
            ]);
        }

        if(attendanceRecords.length == 0){
            console.log('No attendance records found');
            throw new ApiError(404, 'No attendance records found');
        }

        res.status(200).json({success:true, data: attendanceRecords});
        
    } catch (error) {
        next(error);        
    }

};

// @desc mark attendance
// @route POST /api/attendance/mark
// @access private
const markAttendance = async(req, res, next) => {
    try {
        const {status}  = req.body;
        const attendanceMarked = await Attendance.findOne({userId: req.user.userId, date: {$gte: new Date().setHours(0,0,0,0), $lte: new Date().setHours(23,59,59,999)}});
        if(attendanceMarked){
            console.log('Attendance already marked for today');
            throw new ApiError(400, 'Attendance already marked for today');
        }

        const attendanceRecord = await Attendance.create({
            userId: req.user.userId,
            date: new Date(),
            status
        });

        res.status(201).json({success:true, data: attendanceRecord});
        
    } catch (error) {
        next(error);        
    }

};

module.exports = {
    getAttendance,
    markAttendance
};