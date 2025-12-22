
const mongoose = require('mongoose');
const { default: dbConnect } = require('./lib/mongodb');
const { default: User } = require('./models/User');

async function test() {
    console.log("Connecting...");
    await dbConnect();
    console.log("Connected state:", mongoose.connection.readyState);
    console.log("Database Name:", mongoose.connection.db.databaseName);
    console.log("User Model Collection:", User.collection.name);
    process.exit(0);
}

test().catch(console.error);

export { };
