import express from "express";
import { getAllTickets, getTicketById, createTicket, updateTicket, deleteTicket } from "../controllers/tickets.controller.js";
import { verifyToken , isAdmin } from "../middleware/auth.middleware.js";

const router = express.Router();

router.get("/", verifyToken, isAdmin, getAllTickets);
router.get("/:id", getTicketById);
router.post("/", createTicket);
router.put("/:id", updateTicket);
router.delete("/:id", deleteTicket);

export default router;