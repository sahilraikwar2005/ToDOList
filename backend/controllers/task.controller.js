const taskModel = require('../models/task.model');



// Create a new task
const createTask= async (req,res) => {
    try {
        // extracting data from req body
        const {title,description,completed}=req.body;

        //validating the data
        if (!title) {
            return res.status(400).json({ message: "Title is required" });
        }
        //creating a new task
        const newTask=  await taskModel.create({
            title:title,
            description:description,
            completed:completed
        })
        return res.status(200).json({
            message:"Task created successfully",
            task:newTask
        })

    } catch (error) {
        return res.status(404).json({
            message:"internal server error"
        })
        console.log(error);
        
    }
}

// Get all tasks
const getAllTaks=async (req,res)=>{
    try {
       const tasks= await taskModel.find();// to get all the tasks from the database

       if(!tasks || tasks.length===0){// if there are no tasks in the database
        return res.status(404).json({
            message:"No tasks found"
        })
       }

       return res.status(200).json({
        message:"Tasks fetched successfully",
        success:true,
        count:tasks.length,
        data:tasks
       })// if there are tasks in the database then return them to the client
        
    } catch (error) {
        return res.status(404).json({
            message:"internal server error"
        })
        console.log(error);
    }
}

const toGetSingleTask=async (req,res)=>{
    try {
        const id=req.params.id;// to get the id of the task from the request parameters


        // to get the task from the database using the id
        const task=await taskModel.findById(id);

        if (!task) {
            return res.status(404).json({
                message:"Task not found"
            })
        }

        return res.status(200).json({
            message:"Task fetched successfully",
            success:true,
            data:task
        })
    } catch (error) {
        return res.status(500).json({
            message:"internal server error"
        })
    }
}


// Update a task
const updateTask=async (req,res)=>{
    try {
        const id=req.params.id;// to get the id of the task from the request parameters
        const {title,description,completed}=req.body;// to get the updated data from the request body
        
       // to find the task in the database using the id and update it with the new data
         const updatedTask=await taskModel.findByIdAndUpdate(id,{
            title,
            description,
            completed
         },{new:true});// the {new:true} option is used to return the updated task instead of the old task
     

         // if the task is not found in the database then return an error message
         if(!updatedTask){
            return res.status(404).json({
                message:"Task not found"
            })
         }
         // if the task is updated successfully then return the updated task to the client
         return res.status(200).json({
            message:"Task updated successfully",
            success:true,
            data:updatedTask
         })

    } catch (error) {
        return res.status(500).json({
            message:"internal server error"
        })
    }
}


// Delete a task
const deleteTask=async (req,res)=>{
    try {
        const id= req.params.id;

        const deletedTask= await taskModel.findByIdAndDelete(id);

        if(!deletedTask){
            return res.status(404).json({
                  message:"Task not found"
            })
        } 

         return res.status(200).json({
            message:"Task deleted successfully",
            success:true,
            data:deletedTask
         })



    } catch (error) {
        return res.status(500).json({
            message:"internal server error"
        })
    }
}


module.exports={
    createTask,
    getAllTaks,
    toGetSingleTask,
    updateTask,
    deleteTask
}