import express from "express";
import { dummyAI } from "../controllers/aiController.js";
import protect from "../middleware/authMiddleware.js";

const r = express.Router();
r.post("/score", protect, dummyAI);
export default r;
