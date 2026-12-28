
import User from "../models/user.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const loginController = async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log(email,password);
    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required",
      });
    }

    const checkUser = await User.findOne({ email });

    if (!checkUser) {
      return res.status(401).json({
        message: "Invalid Username or Password",
      });
    }

    const checkPassword = await bcrypt.compare(
      password,
      checkUser.passwordHash
    );

    if (!checkPassword) {
      return res.status(401).json({
        message: "Invalid Username or Password",
      });
    }

    const tokenPayload = {
      email: checkUser.email,
      name: checkUser.name,
      username: checkUser.username,
    };

    const token = jwt.sign(
      tokenPayload,
      process.env.SECRET,
      { expiresIn: "1d" }
    );

    return res.status(200).json({
      token,
      username: checkUser.username,
      name: checkUser.name,
      email: checkUser.email,
    });

  } catch (error) {
    console.error("Login Error:", error);


    
    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};


const registerController = async (req, res) => {
  try {
    const { name, email, username, password } = req.body;

    if (!name || !email || !username || !password) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    const checkEmailExist = await User.findOne({ email });

    if (checkEmailExist) {
      return res.status(409).json({
        message: "Email Already Exists",
      });
    }

    const checkUserExist = await User.findOne({ username });

    if (checkUserExist) {
      return res.status(409).json({
        message: "Username Already Exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      name,
      username,
      email,
      passwordHash: hashedPassword,
    });

    await user.save();

    return res.status(201).json({
      message: "User registered successfully",
    });

  } catch (error) {
    console.error("Registration Error:", error);
    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

export { loginController, registerController };
