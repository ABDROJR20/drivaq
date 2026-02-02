
const mongoose = require('mongoose');

// Connect to MongoDB
const MONGODB_URI = "mongodb+srv://moizali2577_db_user:3AtOtkaD2n2QwgzG@cluster0.bsaxbc9.mongodb.net/Drivaq?appName=Cluster0";

async function findAdmins() {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log("Connected to DB");

        const UserSchema = new mongoose.Schema({}, { strict: false });
        const User = mongoose.model('User', UserSchema);

        const admins = await User.find({ role: 'admin' });
        
        console.log(`Found ${admins.length} admins:`);
        admins.forEach(admin => {
            console.log(`ID: ${admin._id}, Email: ${admin.email}, Name: ${admin.name || admin.firstName}`);
        });

    } catch (error) {
        console.error("Error:", error);
    } finally {
        await mongoose.disconnect();
    }
}

findAdmins();
