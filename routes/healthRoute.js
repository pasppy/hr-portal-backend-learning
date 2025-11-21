const express = require('express');
const router = express.Router();

// @desc health check route
// @route GET /api/health
// @access public 
router.get('/', (req, res) => {
    res.status(200).json({status: 'OK', timestamp: new Date().toLocaleString()});
});

module.exports = router;