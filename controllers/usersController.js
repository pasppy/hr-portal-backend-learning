const {ApiError} = require('../middlewares/errorHandler');
const User = require('../models/User');
const bcrypt = require('bcrypt');

// @desc edit user profile
// @route PUT /api/users/:id
// @access private (admin)
const editUser = async(req, res, next) => {
    try {
        const {name, email, department, role} = req.body;

        const user = await User.findByIdAndUpdate(req.params.id, {
            name,
            email,
            department,
            role
        }, {new: true}).select('-password').exec();

        if(!user){
            console.log('User not found');
            throw new ApiError(404, 'User not found');
        }  

        res.status(200).json({message: user});
    } catch (error) {
        next(error);
    }
};

// @desc create new user
// @route POST /api/users
// @access private (admin)
const createUser = async(req, res, next) => {
    try {
        const {name, email, department, role, password, permissions} = req.body;
        if(!name || !email || !password || !department || !role){
            console.log('All fields are required');
            throw new ApiError(400, 'All fields are required');
        }

        const userExists = await User.findOne({email});
        if(userExists){
            console.log('User with this email already exists');
            throw new ApiError(400, 'User with this email already exists');
        }
        
        // parsing the permissions string into an array
        const userPerms = permissions?.split(',').map(item => item.trim()).filter(item=> item.length > 0) || [];
        const hasedPass= await bcrypt.hash(password, 10);

        const newUser = await User.create({
            name,
            email,
            department,
            role,
            password: hasedPass,
            permissions: userPerms
        })

        res.status(201).json({message:newUser});

    } catch (error) {
        next(error);
    }
};

// @desc get all users
// @route GET /api/users
// @access private (admin)
const getAllUsers = async(req, res, next) => {
    try {
        const users = await User.find().select('-password').exec();
        if(users.length === 0){
            console.log('No users found');
            throw new ApiError(404, 'No users found');
        }
        res.status(200).json({total_users: users.length, users});
    } catch (error) {
        next(error);
    }
};

// @desc remove user
// @route DELETE /api/users/:id
// @access private (admin)
const removeUser = async(req, res, next) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id).exec();
        if(!user){
            console.log('User not found');
            throw new ApiError(404, 'User not found');
        }
        res.send('user removed');
    } catch (error) {
        next(error);
    }
};

// @desc modify user permissions
// @route PUT /api/users/:id/permissions
// @access private (admin)
const modifyPermission = async(req, res, next) => {
    try {
        let {permissions} = req.body;

        if(permissions== undefined){
            console.log('Permissions field is required');
            throw new ApiError(400, 'Permissions field is required');
        }
        
        permissions = permissions?.split(',').map(item => item.trim()).filter(item=> item.length > 0) || [];
        const user = await User.findByIdAndUpdate(req.params.id, {
            permissions
        }, {new: true}).select('-password').exec();

        if(!user){
            console.log('User not found');
            throw new ApiError(404, 'User not found');
        }       

        res.status(200).json({message: user});

    } catch (error) {
        next(error);
    }
};

module.exports = {   
    editUser,
    getAllUsers,
    removeUser,
    modifyPermission,
    createUser
};


