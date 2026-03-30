import db from '../config/db.js' // Import db file
// See create_users_table for reference if need help

export async function up() {
    try {
        await db.query(`
            DO $$ BEGIN
                CREATE TYPE source_options AS ENUM ('osm', 'user');
            EXCEPTION
                WHEN duplicate_object THEN null;
            END $$;
        `)

        await db.query(`
            CREATE TABLE IF NOT EXISTS courts (
                id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
                name VARCHAR(255) DEFAULT 'Basketball Court',
                latitude NUMERIC(10, 8) UNIQUE,
                longitude NUMERIC(10, 8) UNIQUE,
                address VARCHAR(255) UNIQUE,
                CONSTRAINT chk_location_provded CHECK (
                    (address IS NOT NULL) OR
                    (latitude IS NOT NULL AND longitude IS NOT NULL)
                ),
                indoor BOOLEAN DEFAULT FALSE,
                source source_options DEFAULT 'user',
                features JSONB DEFAULT '{}'
            )
        `)
    } catch (error) {
        console.log(error);
    }
}

export async function down() {
    try {
        await db.query(`DROP TABLE IF EXISTS reminders`);
        await db.query(`DROP TYPE IF EXISTS source_options`);

        console.log("Migration DOWN successful");
    } catch (error) {
        console.log(error);
    }
}

up()