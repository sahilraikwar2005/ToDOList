const express=require('express');
const router=express.Router();
const taskController=require('../controllers/task.controller');




router.post('/create',taskController.createTask);
router.get('/get-all-task',taskController.getAllTaks);
router.get('/get-single-task/:id',taskController.toGetSingleTask);
router.put('/update-task/:id',taskController.updateTask);
router.delete('/delete-task/:id',taskController.deleteTask);






module.exports=router;