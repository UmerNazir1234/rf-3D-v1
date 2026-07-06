const mongoose = require('mongoose')

let isConnected = false;

const connectDB = async () => {
    if(isConnected) return;

    const db = process.env.DB.replace("<password>", process.env.PASSWORD);

    const conn = await mongoose.connect(db,{
        maxPoolSize: 5,
    });

    isConnected = conn.connection.readyState;
    console.log("MongoDB Connected...");
};

module.exports = connectDB;