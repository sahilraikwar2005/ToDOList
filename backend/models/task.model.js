const mongoose=require('mongoose');

const taskSchema=new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    description:{
        type:String
        
    },
    completed:{
        type:Boolean,
        default:false
    }
})



const taskModel=mongoose.model('Task',taskSchema);

module.exports=taskModel;