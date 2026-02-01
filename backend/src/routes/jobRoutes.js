import express from "express";
import { createJob, getJobs } from "../controllers/jobController.js";
import protect from "../middleware/authMiddleware.js";
import authorize from "../middleware/roleMiddleware.js";

const r = express.Router();

r.get("/", getJobs);
r.post("/", protect, authorize("recruiter"), createJob);

export default r;
