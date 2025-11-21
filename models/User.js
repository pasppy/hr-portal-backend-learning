const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name:{
        type: String,
        required: true
    },
    email:{
        type: String,
        required: true,
        unique: true
    },
    role:{
        type: String, 
        enum:['admin', 'employee', 'manager'],
        default: 'employee'
    },
    department:{
        type: String,
        required: true
    },
    password:{
        type: String,
        required: true
    },
    failedLoginAttempts:{
        type: Number,
        default: 0
    },
    lockedUntil:{
        type:Date,
        default: null
    },
    token:{
        type: String,
        default: null
    },
    permissions:{
        type: [String],
        default: []
    }
}, {timestamps: true});

module.exports = mongoose.model("User", userSchema);