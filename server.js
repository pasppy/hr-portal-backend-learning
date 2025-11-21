require('dotenv').config(); // Load environment variables
require('./config/dbConfig')(); // Connect to the database

const express = require('express');
const app = express();
const port = process.env.PORT || 3000;
const {errorHandler}= require('./middlewares/errorHandler');
const rateLimit = require("./middlewares/rateLimit");
const cors= require('cors');
const helmet= require('helmet');

const healthRoute = require('./routes/healthRoute');
const leavesRoute = require('./routes/leavesRoute');
const usersRoute = require('./routes/usersRoute');
const adminRoute = require('./routes/adminRoute');
const authRoute = require('./routes/authRoute');
const salaryRoute = require('./routes/salaryRoute');
const attendanceRoute = require('./routes/attendanceRoute');


// security middlewares
app.use(helmet());
// app.use(cors({
//     origin: 'origin url',
//     credentials: true,
// }))


// body and url parser middleware
app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(rateLimit);

// Routes
app.use('/api/health', healthRoute);
app.use('/api/leaves',leavesRoute);
app.use('/api/users', usersRoute);
app.use('/api/admin', adminRoute);
app.use('/api/salary', salaryRoute);
app.use('/api/auth', authRoute);
app.use('/api/attendance', attendanceRoute);

app.use(errorHandler);

// Start the server
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});