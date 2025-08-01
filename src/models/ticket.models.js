import db from "../db/db.js";

const Ticket = {
  async create({ title, description, priority, userId }) {
    const query = `
            INSERT INTO tickets (title, description, priority, status, user_id)
            VALUES ($1, $2, $3, 'open', $4)
            RETURNING *
        `;
    const values = [title, description, priority, userId];
    const result = await db.query(query, values);
    return result.rows[0];
  },
  async findById(id) {
    const query = `
        SELECT t.*, u.name as user_name 
        FROM tickets t 
        JOIN users u ON t.user_id = u.id 
        WHERE t.id = $1
    `;
    const result = await db.query(query, [id]);
    return result.rows[0];
  },
  async findAll() {
    const query = `
        SELECT t.*, u.name as user_name 
        FROM tickets t 
        JOIN users u ON t.user_id = u.id 
        ORDER BY t.created_at DESC
    `;
    const result = await db.query(query);
    return result.rows;
  },
  async update({ id, status, priority }) {
    const query = `
            UPDATE tickets 
            SET status = COALESCE($2, status),
                priority = COALESCE($3, priority),
                updated_at = CURRENT_TIMESTAMP
            WHERE id = $1
            RETURNING *
        `;
    const values = [id, status, priority];
    const result = await db.query(query, values);
    return result.rows[0];
  },
  async delete(id) {
    const query = `
        DELETE FROM tickets WHERE id = $1
        RETURNING *
    `;
    const result = await db.query(query, [id]);
    return result.rows[0];
  },
};

export default Ticket;
