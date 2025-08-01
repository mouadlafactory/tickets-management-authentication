import Ticket from "../models/ticket.models.js";

export const getAllTickets = async (req, res) => {
    try {
        const tickets = await Ticket.findAll();
        res.json({
            success: true,
            data: tickets,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            errors: error.message,
        });
    }
};

export const getTicketById = async (req, res) => {
    try {
        const { id } = req.params;
        if (!id) {
            return res.status(400).json({
                success: false,
                errors: "Ticket ID is required",
            });
        }

        const ticket = await Ticket.findById(id);

        if (!ticket) {
            return res.status(404).json({
                success: false,
                errors: "Ticket not found",
            });
        }
        res.json({
            success: true,
            data: ticket,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            errors: error.message,
        });
    }
};


export const createTicket = async (req, res) => {
    try {
        const { title, description, priority, userId } = req.body;
        if (!title || !description || !priority || !userId) {
            return res.status(400).json({
                success: false,
                errors: "All fields are required",
            });
        }
        const ticket = await Ticket.create({ title, description, priority, userId });
        res.json({
            success: true,
            data: ticket,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            errors: error.message,
        });
    }
};


export const updateTicket = async (req, res) => {
    try {
        const { id } = req.params;
        if (!id) {
            return res.status(400).json({
                success: false,
                errors: "Ticket ID is required",
            });
        }
        const { status, priority } = req.body;
        const ticket = await Ticket.update({ id, status, priority });
        res.json({
            success: true,
            data: ticket,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            errors: error.message,
        });
    }
};

export const deleteTicket = async (req, res) => {
    try {
        const { id } = req.params;
        if (!id) {
            return res.status(400).json({
                success: false,
                errors: "Ticket ID is required",
            });
        }
        const ticket = await Ticket.delete(id);
        res.json({
            success: true,
            data: ticket,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            errors: error.message,
        });
    }
};