import express from "express";

import {
  getPackages,
  createPackage,
  updatePackage,
  deletePackage
} from "../controllers/packageController.js";


const router = express.Router();


// Public + Admin read packages
router.get("/", getPackages);


// Admin create package
router.post("/", createPackage);


// Admin update package
router.patch("/:id", updatePackage);


// Admin delete package
router.delete("/:id", deletePackage);



export default router;