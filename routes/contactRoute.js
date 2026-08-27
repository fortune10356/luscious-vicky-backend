import express from "express";
import ContactController from "../controllers/contactController.js";

const router = express.Router();

router.post("/feedback", ContactController);

export default router;