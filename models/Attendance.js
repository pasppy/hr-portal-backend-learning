const mongoose = require('mongoose');

const attendaceSchema = new mongoose.Schema({

    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    date: {
        type: Date,
        required: true
    },
    status: {
        type: String,
        enum: ['Present', 'Absent', 'On Leave', 'Work From Home'],
        default: 'Absent'
    }
}, {timestamps:true})

module.exports = mongoose.model('Attendance', attendaceSchema);
