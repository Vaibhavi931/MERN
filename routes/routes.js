import express from "express";
import { xyz, addContact } from "../controller/homeController.js";

const router = express.Router();

// Home route (GET http://localhost:PORT/)
router.get("/", xyz);

// Add contact route (GET http://localhost:PORT/add-contact?name=...&phone=...&email=...)
router.get("/add-contact", addContact);

export default router;
