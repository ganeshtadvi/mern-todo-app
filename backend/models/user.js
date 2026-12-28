import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  username: {
    type: String,
    required: true,
  },
  email: {
    required: true,
    type: String,
  },
  passwordHash:{
    required:true,
    type:String
  }
});

const User = new mongoose.model("user", userSchema);

export default User;
