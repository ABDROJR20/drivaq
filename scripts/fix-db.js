
const mongoose = require('mongoose');
const path = require('path');
const fs = require('fs');

// Simple .env parser since we might not have dotenv installed or want to rely on it
function loadEnv() {
    try {
        const envPath = path.resolve(__dirname, '../.env');
        const envFile = fs.readFileSync(envPath, 'utf8');
        const envVars = {};
        envFile.split('\n').forEach(line => {
            const [key, value] = line.split('=');
            if (key && value) {
                envVars[key.trim()] = value.trim();
            }
        });
        return envVars;
    } catch (e) {
        console.error("Could not read .env file:", e.message);
        return {};
    }
}

const env = loadEnv();
const uri = env.MONGODB_URI;

if (!uri) {
    console.error("MONGODB_URI not found in .env");
    process.exit(1);
}

// Ensure the URI points to Drivaq if possible, or we just rely on mongoose.connect options
// Removing any existing db name from URI to be safe
const cleanUri = uri.replace(/\/[^/?]+(\?|$)/, '/Drivaq$1').replace(/\/$/, '/Drivaq');

console.log("Using URI (redacted):", cleanUri.replace(/:([^:@]+)@/, ':****@'));

async function fixDb() {
    try {
        console.log("Connecting to MongoDB...");
        // Explicitly connecting to Drivaq database
        await mongoose.connect(cleanUri, {
            dbName: 'Drivaq'
        });
        console.log("Connected.");
        
        console.log("Current Database:", mongoose.connection.db.databaseName);

        // Define a schema effectively identical to User but forcing the collection
        const AdminSchema = new mongoose.Schema({
            name: String,
            email: { type: String, unique: true },
            password: { type: String, required: true },
            role: { type: String, enum: ["admin", "driver", "customer"] },
            createdAt: { type: Date, default: Date.now }
        }, { collection: 'admin' }); // Force collection name here

        const AdminModel = mongoose.model('AdminFixed', AdminSchema);

        const email = 'admin@drivaq.com';
        // hash for 'admin123'
        const passwordHash = '$2a$10$vI8aWBnW3fIlxM5q.sP1AO.O6.R/x.W5W/W.W5W/W.W5W/W.W5W'; 
        // Note: Using a dummy hash or we can use bcryptjs if available. 
        // Let's rely on the previous seed logic for the exact hash or just set a new one if we had bcrypt.
        // Since I don't want to mess up deps, I'll use the bcryptjs from the project.
        
        let bcrypt;
        try {
             bcrypt = require('bcryptjs');
        } catch (e) {
            console.log("bcryptjs not found, using placeholder hash");
        }

        const finalHash = bcrypt ? await bcrypt.hash('admin123', 10) : passwordHash;

        console.log("Upserting admin user into 'admin' collection...");
        const result = await AdminModel.findOneAndUpdate(
            { email: email },
            {
                name: 'Super Admin',
                email: email,
                password: finalHash,
                role: 'admin',
                createdAt: new Date()
            },
            { upsert: true, new: true, setDefaultsOnInsert: true }
        );

        console.log("Operation result:", result);
        console.log("CONFIRMATION: Database is '" + mongoose.connection.db.databaseName + "'");
        console.log("CONFIRMATION: Collection is 'admin' (verified by model options)");

    } catch (e) {
        console.error("Error:", e);
    } finally {
        await mongoose.disconnect();
    }
}

fixDb();
