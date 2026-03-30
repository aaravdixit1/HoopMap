import db from '../config/db.js' // Import our database from db.js

export async function up() { // Migrating up (something new)
    try {
        await db.query(`
            CREATE TABLE IF NOT EXISTS users (
                id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
                email VARCHAR(255) UNIQUE NOT NULL,
                username VARCHAR(255) UNIQUE NOT NULL,
                password_hash VARCHAR(255) NOT NULL,
                first_name VARCHAR(255) NOT NULL,
                last_name VARCHAR(255) NOT NULL,
                preferences JSONB DEFAULT '{}',
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `); // Create a new table if it doesn't exist yet called users
                // id as primary key and auto incremeted, none will have same id
                // name of users, uo to 100 chars, will be unique, and can never be null
                // created_at is just a timestamp, takes the current timestamp as default
    } catch (error) {
        console.log(error)
    } // if it doesn't work throw error
}

export async function down() { // Migrating down (go back/fix/revert changes)
    try {
        await db.query('DROP TABLE IF EXISTS users'); // Drops the table if "users" exists
    } catch(error) {
        console.log(error);
    }
}

up() // Here we want to create it so we do up
     // Using a tool will create this automatically
     // Will typically say either migrate up or down