import express from "express";

import {
  createInquiry,
  getInquiries,
  updateInquiry,
  deleteInquiry
} from "../controllers/inquiryController.js";

import { protect } from "../middleware/authMiddleware.js";


const router = express.Router();


// Public contact form
router.post("/", createInquiry);


// Admin management (Protected)
router.get("/", protect, getInquiries);

router.patch("/:id", protect, updateInquiry);

router.delete("/:id", protect, deleteInquiry);


export default router;