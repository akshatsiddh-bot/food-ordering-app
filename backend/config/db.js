import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("Connected to MongoDB successfully");
  } catch (err) {
    console.log("Database Connection Error");

    console.log(err.message);

    process.exit(1);
  }
};

export default connectDB;
