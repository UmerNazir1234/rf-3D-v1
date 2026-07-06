const connectDB = require('../utils/connectDB');

async function dbMiddleware(req,res,next){
    try {
        await connectDB();
        next();
    } catch (error) {
        console.error("DB connection error:",error);
        return res.status(500).json({message: "Database connection failed" });
    }
}

module.exports = dbMiddleware;