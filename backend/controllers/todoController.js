
import express from "express";
import mongoose from "mongoose";
import todoModel from "../models/todoSchema.js";

const createTodoController= (req,res)=>{
const {title,description}=req.body

const newTodo=new todoModel({title,description})
newTodo.save()
.then((result)=>{
    res.status(201).json({message:"Todo created successfully",todo:result})
})
.catch((err)=>{
    res.status(500).json({message:"Error creating todo",error:err.message})
})

} 


// const getTodoController=(req,res)=>{


// }



export default createTodoController