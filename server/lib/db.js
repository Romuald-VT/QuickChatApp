import mongoose from "mongoose";

export async function connectDB(){
    try{
    mongoose.connection.on('connected',()=>{console.log('connected to the database ')})
    await mongoose.connect(process.env.MONGO_URI)
    }
    catch(error)
    {
       console.log(error.message)
    }
}
