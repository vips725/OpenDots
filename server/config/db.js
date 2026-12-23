import mongoose from "mongoose";

export const connectDB = async () => {
   const mongodburi = process.env.MONGO_URI;
   if (!mongodburi) {
       console.error("MONGO_URI is not defined");
       process.exit(1);
   }
   try {
       mongoose.connection.on("connected", () => {
           console.log("MongoDB connected");
       });
       await mongoose.connect(mongodburi);
   } catch (error) {
       console.error("MongoDB connection error:", error);
       process.exit(1);
   }
};