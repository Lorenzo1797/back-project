const mongoose=require('mongoose');
require('dotenv').config();

const connectDB=async()=>{
    try{
        const conn=await mongoose.connect(process.env.DATABASE_URL,{
       
        });
        console.log(`MongoDB Connected: ${conn.connection.host}`);
        console.log(`MongoDB Connected: ${conn.connection.name}`);
    }catch(err){
        console.error(`Error: ${err.message}`);
        process.exit(1);
    }
};

module.exports=connectDB;