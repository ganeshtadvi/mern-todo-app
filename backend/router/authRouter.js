import express from 'express';
//import { loginController, registerController } from '../controllers/authController.js';
import { loginController, registerController } from '../controllers/authConroller.js';
const authRouter = express.Router();

authRouter.post('/login', loginController);

authRouter.post('/register', registerController);

export default authRouter;
