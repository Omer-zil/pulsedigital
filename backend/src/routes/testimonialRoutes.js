import express from "express";

import {
  getTestimonials,
  createTestimonial,
  updateTestimonial,
  deleteTestimonial
} from "../controllers/testimonialController.js";


const router = express.Router();


// Public + Admin fetch
router.get("/", getTestimonials);


// Public submit review
router.post("/", createTestimonial);


// Admin approve / hide
router.patch("/:id", updateTestimonial);


// Admin delete
router.delete("/:id", deleteTestimonial);



export default router;