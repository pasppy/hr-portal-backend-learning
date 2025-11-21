const User = require('../models/User');
const Admin  = require('../models/Admin');
const jwt = require('jsonwebtoken');
const {ApiError} = require('../middlewares/errorHandler');
const bcrypt = require('bcrypt');

const MAX_LOGIN_ATTEMPTS = 5;
const LOCK_TIME = 3 * 60 * 1000; // 3 minutes

// @desc user login controller
// @route POST /api/auth/login
// @access public 
const login = async(req, res, next) => {
    try {
        const {email, password} = req.body;
        if(!email || !password){
            console.log('All fields are required');
            throw new ApiError(400, 'All fields are required');
        } 
        const user = await User.findOne({email});  

        // check if user is locked
        if(user.lockedUntil && user.lockedUntil > Date.now()){
            res.set('Retry-After', Math.ceil((user.lockedUntil - Date.now()) / 1000));
            console.log('Account is temporarily locked due to multiple failed login attempts. Please try again later.');
            throw new ApiError(403, 'Account is temporarily locked due to multiple failed login attempts. Please try again later.');
        }

        if(user && (await bcrypt.compare(password, user.password))){

            const token = jwt.sign(
                {
                    userId: user._id,
                    email: user.email,
                    role: user.role,
                    permissions: user.permissions
                },
                process.env.JWT_SECRET,
                {expiresIn: '1d'}
            );
            // on successful login reset attempts and lock
            user.loginAttempts = 0;
            user.lockedUntil = null;

            user.token = token;
            await user.save();
            return res.status(200).json({message: 'Login successful', token});
        }

        // increment login attempts on failure and lock if exceeded
        user.loginAttempts = (user.loginAttempts || 0) + 1;
        
        if(user.loginAttempts >= MAX_LOGIN_ATTEMPTS){
            user.lockedUntil = Date.now() + LOCK_TIME;
            user.loginAttempts = 0; // reset attempts after locking
        }

        await user.save();
        console.log("email or pass invalid");
        throw new ApiError(401, 'Email or password is invalid');

    } catch (error) {
        next(error);        
    }
};

// @desc get current user
// @route POST /api/auth/me
// @access private 
const currentUser = async(req, res, next) => {
    try {
        
        res.status(200).json({user:req.user});

    } catch (error) {
        next(error);        
    }
};


module.exports = {
    login,
    currentUser
};