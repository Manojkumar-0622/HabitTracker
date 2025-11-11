import mongoose from "mongoose";

const connectDB = async () =>{
    try {
        await mongoose.connect(process.env.MONGO_DB)
        console.log("MongoDB Connected Successfully")
    } catch (error) {
        console.log(`MongoDB Connection Faild ${error}`)
        process.exit(1)
    }
}

export default connectDB;