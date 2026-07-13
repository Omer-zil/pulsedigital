import express from "express";

import {
    getAdmins,
    createAdmin,
    deleteAdmin
} from "../controllers/adminController.js";


import { protect } from "../middleware/authMiddleware.js";



const router = express.Router();




// Get all admins
router.get(
    "/",
    protect,
    getAdmins
);




// Create new admin
router.post(
    "/",
    protect,
    createAdmin
);




// Delete admin
router.delete(
    "/:id",
    protect,
    deleteAdmin
);




export default router;