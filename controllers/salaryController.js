const Salary = require('../models/Salary');
const {ApiError} = require('../middlewares/errorHandler');


// @desc get salaries of a user
// @route GET /api/salary?id
// @access private 
const getSalaries = async(req, res, next) => {
    try {
        let salaries;
        if(req.query.id){
            salaries = await Salary.find({userId: req.query.id});
        }else{
            salaries = await Salary.find({userId: req.user.userId});
        }
        if (!salaries || salaries.length === 0) {
            console.log('No salary records found');
            throw new ApiError(404, 'No salary records found');
        }

        res.status(200).json(salaries);
    } catch (error) {
        next(error);
    }
};

// @desc create new salary record
// @route POST /api/salary/:id 
// @access private 
const createSalary = async(req, res, next) => {
    try {
        const {month, year, basicPay, allowances, deductions} = req.body;
        
        if(!month || !year || !basicPay) {
            console.log('Month, year and basic pay are required');
            throw new ApiError(400, 'Month, year and basic pay are required');
        }

        const salary = await Salary.create({
            userId: req.params.id,
            month,
            year,   
            basicPay,
            allowances: allowances || 0,    
            deductions: deductions || 0,
            finalPay: basicPay + (allowances || 0) - (deductions || 0)
        });

        if(!salary) {
            console.log('Failed to create salary record');
            throw new ApiError(500, 'Failed to create salary record');
        }   
        
        res.status(200).json({message: "record created", salary});
    } catch (error) {
        next(error);
    }




    
};

module.exports = {
    getSalaries,
    createSalary,
};  