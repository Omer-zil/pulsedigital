import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import inquiryRoutes from "./routes/inquiryRoutes.js";
import packageRoutes from "./routes/packageRoutes.js";
import serviceRoutes from "./routes/serviceRoutes.js";
import testimonialRoutes from "./routes/testimonialRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";


dotenv.config();


const app = express();

app.get("/test", (req,res)=>{
    res.send("Backend is alive");
});


app.use(cors());
app.use(express.json());

app.use((req,res,next)=>{
    console.log("BODY:", req.body);
    next();
});


app.use("/api/inquiries", inquiryRoutes);
app.use("/api/packages", packageRoutes);
app.use("/api/services", serviceRoutes);
app.use("/api/testimonials", testimonialRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/admins", adminRoutes);


app.get("/",(req,res)=>{
    res.json({
        message:"Vertex Pulse Backend Running"
    });
});


const PORT = process.env.PORT || 5000;


app.listen(PORT,"0.0.0.0",()=>{
    console.log(
      `Server running on port ${PORT}`
    );
});