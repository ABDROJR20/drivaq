
const { default: dbConnect } = require('../lib/mongodb');
const { default: User } = require('../models/User');
require('ts-node/register');

const dotenv = require('dotenv');
dotenv.config({ path: '../.env' }); // Load from root

async function check() {
    console.log("Checking DB Connection...");
    try {
        const conn = await dbConnect();
        console.log("------------------------------------------------");
        console.log("FINAL DB CHECK");
        console.log("Database Name:", conn.connection.db.databaseName);
        console.log("------------------------------------------------");

        const email = 'admin@drivaq.com';
        const user = await User.findOne({ email });
        console.log("Admin User Found?", !!user);
        if (user) {
            console.log("User Collection:", user.collection.name);
            console.log("User Database:", user.db.name);
        } else {
            console.log("Admin user not found, let's seed it now.");
            // Seed logic
            const bcrypt = require('bcryptjs');
            const hashedPassword = await bcrypt.hash('admin123', 10);
            const newUser = await User.create({
                name: 'Super Admin',
                email: email,
                password: hashedPassword,
                role: 'admin'
            });
            console.log("Seeded user:", newUser._id);
        }

        process.exit(0);
    } catch (e) {
        console.error("Error:", e);
        process.exit(1);
    }
}

check();
