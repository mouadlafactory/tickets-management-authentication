import db from "../db/db.js";
import { hashPassword } from "../utils/hashPassword.js";

const User = {
  getAllUsers: async () => {
    const query = `
        SELECT * FROM users
    `;
    const result = await db.query(query);
    return result.rows;
  },
  getUserById: async (id) => {
    const query = `
        SELECT * FROM users WHERE id = $1
    `;
    const values = [id];
    const result = await db.query(query, values);
    return result.rows[0];
  },
  createUser: async ({ name, email, password , role}) => {
    const hashedPassword = await hashPassword(password);
    const query = `
        INSERT INTO users (name, email, password, role) VALUES ($1, $2, $3, $4) RETURNING *
    `;
    const values = [name, email, hashedPassword, role];
    const result = await db.query(query, values);
    return result.rows[0];
  },
  updateUser: async (id, { name, role }) => {
    const query = `
        UPDATE users SET name = COALESCE($1, name), role = COALESCE($2, role) WHERE id = $3 RETURNING *
    `;
    const values = [name, role, id];
    const result = await db.query(query, values);
    return result.rows[0];
  },
  deleteUser: async (id) => {
    const query = `
        DELETE FROM users WHERE id = $1 RETURNING *
    `;
    const values = [id];
    const result = await db.query(query, values);
    return result.rows[0];
  },
  getUserByEmail: async (email) => {
    const query = `
        SELECT * FROM users WHERE email = $1
    `;
    const values = [email];
    const result = await db.query(query, values);
    return result.rows[0];
  },
};

export default User;
