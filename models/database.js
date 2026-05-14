const mongoose = require('mongoose');

const MONGODB_URI = 'mongodb://localhost:27017/uda';

async function connectDB() {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log('Kết nối MongoDB thành công!');
        console.log(`Database: ${mongoose.connection.name}`);
    } catch (error) {
        console.error('Lỗi kết nối MongoDB:', error.message);
    }
}

mongoose.connection.on('connected', () => {
    console.log('Mongoose đã kết nối tới MongoDB');
});

mongoose.connection.on('error', (err) => {
    console.error('Mongoose lỗi kết nối:', err.message);
});


mongoose.connection.on('disconnected', () => {
    console.log('Mongoose đã ngắt kết nối');
});



module.exports = connectDB;
