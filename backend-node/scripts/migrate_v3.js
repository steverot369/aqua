const db = require('../src/config/db');

const migrate = async () => {
    try {
        console.log('Migrating database v3...');

        // Add columns to devices table
        await db.query(`
            DO $$ 
            BEGIN 
                -- Device Firmware & Model
                IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='devices' AND column_name='firmware_version') THEN 
                    ALTER TABLE devices ADD COLUMN firmware_version VARCHAR(50) DEFAULT '1.0.0'; 
                END IF;
                
                IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='devices' AND column_name='model') THEN 
                    ALTER TABLE devices ADD COLUMN model VARCHAR(100) DEFAULT 'AquaSmart Basic'; 
                END IF;

                IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='devices' AND column_name='installation_date') THEN 
                    ALTER TABLE devices ADD COLUMN installation_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP; 
                END IF;

                IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='devices' AND column_name='last_online') THEN 
                    ALTER TABLE devices ADD COLUMN last_online TIMESTAMP; 
                END IF;
            END $$;
        `);
        console.log('✅ Added columns to devices table');

        // Add reason column to water_logs
        await db.query(`
             DO $$ 
            BEGIN 
                IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='water_logs' AND column_name='reason') THEN 
                    ALTER TABLE water_logs ADD COLUMN reason VARCHAR(50) DEFAULT 'manual'; 
                END IF;
            END $$;
        `);
        console.log('✅ Added reason column to water_logs table');

        process.exit(0);
    } catch (error) {
        console.error('❌ Migration failed:', error);
        process.exit(1);
    }
};

migrate();
