const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('MongoDB Connected SuccessFully!')
    } catch (error) {
        console.log('Server Error', error)
    }
}

module.exports=connectDB;