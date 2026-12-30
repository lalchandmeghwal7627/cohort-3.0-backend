import mongoose from "mongoose";

const connectDb = async () => {
    try {
        const connection = await mongoose.connect(process.env.MONGODB_URL);
        console.log("Mongodb connected successfully:", connection.connection.host);

    } catch (err) {
        console.log('MongoDB connection failed:', err.message);
        process.exit(1);
        throw err;

    }
};



export default connectDb;
