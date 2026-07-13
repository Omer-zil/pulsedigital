import express from "express";

import {
  createService,
  getServices,
  updateService,
  deleteService
} from "../controllers/serviceController.js";


const router = express.Router();


// Public + Admin fetch services
router.get("/", getServices);


// Admin create service
router.post("/", createService);


// Admin update service
router.patch("/:id", updateService);


// Admin delete service
router.delete("/:id", deleteService);



export default router;