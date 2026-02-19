import { Router } from "express";
import { protect } from "../middlewares/auth.middleware.js";
import {controller} from "../controllers/auth.controller.js";

// Middlewares

router.get("/admin-data", protect(["admin"]), controller);


const router = Router();


export default router;