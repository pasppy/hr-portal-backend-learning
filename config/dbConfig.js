const mongoose = require('mongoose');
const { ApiError } = require('../middlewares/errorHandler');

const dbConection = async()=>{
    try {
        const connect = await mongoose.connect(process.env.MONGO_URI);
        console.log("Database connected successfully" , connect.connection.host, connect.connection.name);
    }catch(error){
        console.log("Database connection failed", error);
        throw new ApiError(500,"Database connection failed");
    }
}

module.exports = dbConection;