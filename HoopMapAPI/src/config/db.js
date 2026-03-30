import pg from 'pg'; // import the PostgreSQL client for Node.js

const pool = new pg.Pool({
    connectionString: process.env.DATABASE_URL,
}); // Creates a connection pool from database url

// Function to test the database connection (ALREADY TESTED SO COMMENTED OUT)
async function getPgVersion() {
    const client = await pool.connect(); // Connect to pool
    try { // Trying to query our DB version then log it meaning everything is working
        const result = await client.query('SELECT version()');
        console.log(result.rows[0]);
    } finally { // If it's working will log, then finally release
        client.release();
    }
}

getPgVersion(); // Run the function to verify connection

export default pool;