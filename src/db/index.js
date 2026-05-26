import mongoose from "mongoose"

const connectDB = async () => {
    try {
        await  mongoose.connectDB(Process.env.MONGO_URI);
        console.log(`MongoDB connected`)
    }catch(error){
        console.error(`MongoDB connection error`,error);
        process.exit(1)
        
    }
}