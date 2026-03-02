const express = require('express');
const mongoose = require('mongoose');
const workoutsRoutes = require('./routes/workouts');
require('dotenv').config();
const app = express();
app.use(express.json());
app.use((req, res, next) => {
    console.log(req.path, req.method);
    next();
})
app.use('/api/workouts', workoutsRoutes)
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        app.listen(process.env.PORT, () => {
            console.log('connected to db & Server is running on port', process.env.PORT);
        });
    })
    .catch((error) => {
        console.log(error);
    });

const port = process.env.PORT || 3000;