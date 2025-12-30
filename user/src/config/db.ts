import mongoose from "mongoose";
const connectDb=async()=>{
    const url =process.env.MONGO_URI;
    if(!url){
        throw new Error("Mongo _URi is not define in enviroment variables")
    }
    try {
        await mongoose.connect(url,{
            dbName:"Chatappmicroserviceapp"
        })
        console.log("Connected to Mongodb");
    } catch (error) {
        console.error("Failed to connect to MongoDB",error)
        process.exit(1);
    }
};
export default connectDb;