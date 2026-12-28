import express from "express";

import  createTodoController  from "../controllers/todoController.js";

const todoRouter = express.Router();

todoRouter.post('/create',createTodoController)

// todoRouter.get('/get',getTodoController)

// todoRouter.put('/update/:id',updateTodoController)

// todoRouter.delete('/delete/:id',deleteTodoController)


export default todoRouter