import mongoose from 'mongoose';

// Resolves once MongoDB is connected; throws if it can't
const connectDB = () => mongoose.connect(process.env.MONGO_URI);

export default connectDB;
