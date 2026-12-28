import express from "express";
import authRouter from "./router/authRouter.js";
import todoRouter from "./router/createTodoRouter.js";
import cors from 'cors'
import mongoose from "mongoose";
import dotenv from 'dotenv'

dotenv.config()


mongoose
  .connect("mongodb+srv://ganesh:ganesh@backend-practice.enpdix7.mongodb.net/")
  .then(() => {
    console.log("Mongoose connected");
  })
  .catch((err) => {
    console.log(err);
  });
  
const app = express();

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json())

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.use("/auth", authRouter);

app.use("/api/todo", todoRouter);

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
