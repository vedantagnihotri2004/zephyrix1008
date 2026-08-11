import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/zephyrix_db', {
      serverSelectionTimeoutMS: 4000,
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB Connection Warning: ${error.message}`);
    console.warn(`⚠️ Backend is running, but MongoDB connection failed. Please configure MONGO_URI in backend/.env (e.g., MongoDB Atlas string) or start local MongoDB.`);
  }
};

export default connectDB;
