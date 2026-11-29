const mongoose = require('mongoose');

const connectDB = async ()=>{
    try {
        mongoose.connect(process.env.MONGO_URI)
        .then(()=>{
            console.log('Database connected successfully')
        })
        .catch((err)=>{
            console.error('Database connection error :',err)
            process.exit(1);
        })
    } catch (error) {
        console.log('Database connection problem');
    }
}

module.exports = connectDB;