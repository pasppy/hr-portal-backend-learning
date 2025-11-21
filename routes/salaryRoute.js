const express = require('express');
const router = express.Router();
const { getSalaries, createSalary } = require('../controllers/salaryController');
const { validateToken, validatePermission } = require('../middlewares/validation');


router.get("/", validateToken, validatePermission(["salary:read"]), getSalaries);
router.route("/:id").post(validateToken, validatePermission(["salary:create"]), createSalary)

module.exports = router;