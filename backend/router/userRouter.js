import express from "express";
import { getDashboard } from "../controller/userController.js";
import { verifyToken } from "../middleware/verifyToken.js";

const router = express.Router();

router.get("/dashboard",verifyToken, getDashboard);

export default router;