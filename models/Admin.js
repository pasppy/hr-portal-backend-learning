const mongoose = require('mongoose');

const adminSchema = new mongoose.Schema({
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
        default: 'admin'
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
    password:{
        type: String,
        required: true
    },
}, {timestamps: true});

module.exports = mongoose.model("Admin", adminSchema);