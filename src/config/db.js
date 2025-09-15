import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();


const connectDB = () => {

    
    const mongodbURI = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASSWORD}@cluster0.fwsnzhz.mongodb.net/${process.env.DB_NAME}?retryWrites=true&w=majority&appName=Cluster0`;

    mongoose.connect(mongodbURI)
    .then(()=>{
        console.log("connected to DB");
    })
    .catch((error)=>{
        console.log("connection error:",error);
    });
};

export default connectDB;