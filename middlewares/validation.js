const jwt = require('jsonwebtoken');
const User= require('../models/User');  
const Admin= require('../models/Admin');
const {ApiError} = require('../middlewares/errorHandler');

exports.validateAdmin = (req, res, next) => {
    const userRole = req.user.role;
    if(userRole !== 'admin'){
        console.log('Forbidden: Admins only');
        return res.status(403).json({ message: 'Forbidden: Admins only' });
    }
    next();
}

exports.validateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const authToken = authHeader?.split(' ')[1];

    if(!authToken){
        console.log("Token not found");
        return res.status(401).json({ message: 'Unauthorized: No token provided' });        
    }

    jwt.verify(authToken, process.env.JWT_SECRET, async(err, decoded) => {
        try {
            if(err){
            console.log("token expired");
            throw new ApiError(403, 'Forbidden: token expired');
            }
            if(decoded.role === 'admin'){
                const admin = await Admin.findOne({token: authToken}).select('-password -__v -createdAt -updatedAt');
                if(!admin){
                    console.log("Invalid token");
                    throw new ApiError(403, 'Forbidden: Invalid token');

                }
                req.user = decoded;
                next();
            } 
            else{
                const user = await User.findOne({token: authToken}).select('-password -__v -createdAt -updatedAt');
                if(!user){
                    console.log("Invalid token");
                    throw new ApiError(403, 'Forbidden: Invalid token');
                }
                req.user = decoded;
                next();
            }
        
        } catch (error) {
            next(error);
        }
    })
}

exports.validatePermission = (requiredPermissions = []) => {
    return (req, res, next) => {
        
        // if admin, allow all permissions
        if(req.user.role === 'admin'){
            return next();
        }

        const userPerms = req.user.permissions || []; 
        for (let permission of requiredPermissions) {
            if(!(userPerms.includes(permission))){
                console.log('Forbidden: Insufficient permissions');
                return res.status(403).json({ message: 'Forbidden: Insufficient permissions' });
            }
        }
        next();
    }
}