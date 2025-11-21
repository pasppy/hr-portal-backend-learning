const {ApiError} = require('../middlewares/errorHandler');
const Admin = require('../models/Admin');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const MAX_LOGIN_ATTEMPTS = 5;
const LOCK_TIME = 30 * 1000; // 3 minutes

// @desc create new admin user
// @route POST /api/admin
// @access private (admin)
const createAdmin = async(req, res, next) => {
    try {
        const {name, email, password} = req.body;
        if(!name || !email || !password){
            console.log('All fields are required');
            throw new ApiError(400, 'All fields are required');
        }

        const userExists = await Admin.findOne({email});

        if(userExists){
            console.log('User with this email already exists');
            throw new ApiError(400, 'User with this email already exists');
        }
        
        const hasedPass= await bcrypt.hash(password, 10);

        const newUser =await Admin.create({
            name,
            email,
            role: 'admin',
            password: hasedPass,
        })

        return res.status(201).json({message: newUser});

    } catch (error) {
        next(error);
    }
};

// @desc admin login controller
// @route POST /api/admin/login
// @access public 
const adminLogin = async(req, res, next) => {
    try {
        const {email, password} = req.body;
        if(!email || !password){
            console.log('All fields are required');
            throw new ApiError(400, 'All fields are required');
        } 

        const user = await Admin.findOne({email});  

        // check if user is locked
        if(user?.lockedUntil && user?.lockedUntil > Date.now()){
            res.set('Retry-After', Math.ceil((user.lockedUntil - Date.now()) / 1000));
            console.log('Account is temporarily locked due to multiple failed login attempts. Please try again later.');
            throw new ApiError(403, 'Account is temporarily locked due to multiple failed login attempts. Please try again later.');
        }

        if(user && (await bcrypt.compare(password, user.password))){
            const token = jwt.sign(
                {
                    userId: user._id,
                    email: user.email,
                    role: user.role
                },
                process.env.JWT_SECRET,
                {expiresIn: '1d'}
            );
            // on successful login reset attempts and lock
            user.failedLoginAttempts = 0;
            user.lockedUntil = null;

            user.token = token;
            await user.save();
            return res.status(200).json({message: 'Login successful', token});
        }

         // increment login attempts on failure and lock if exceeded
        if(user) user.failedLoginAttempts = (user?.failedLoginAttempts || 0) + 1;
        
        if(user?.failedLoginAttempts >= MAX_LOGIN_ATTEMPTS){
            user.lockedUntil = Date.now() + LOCK_TIME;
            user.failedLoginAttempts = 0; // reset attempts after locking
        }

        await user?.save();
        
        console.log("email or pass invalid");
        throw new ApiError(401, 'Email or password is invalid');

    } catch (error) {
        next(error);        
    }
};

module.exports = {   
    createAdmin,
    adminLogin
};