const mongoose=require('mongoose');


const connectDb=async ()=>{
    try {
        await mongoose.connect(process.env.Mongo_URL);
        console.log("db connected");
        
    } catch (error) {
        console.log("db connection error");
        
    }
}


module.exports=connectDb;