
const mongoose = require('mongoose');

// Connect to MongoDB
const MONGODB_URI = "mongodb+srv://moizali2577_db_user:3AtOtkaD2n2QwgzG@cluster0.bsaxbc9.mongodb.net/Drivaq?appName=Cluster0";

async function updateAdminEmail() {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log("Connected to DB");

        const UserSchema = new mongoose.Schema({}, { strict: false });
        const User = mongoose.model('User', UserSchema);

        const oldEmail = "admin@drivaq.com";
        const newEmail = "admin@yopmail.com";

        const result = await User.updateOne(
            { email: oldEmail }, 
            { $set: { email: newEmail } }
        );

        if (result.matchedCount === 1) {
            console.log(`Successfully updated admin email from ${oldEmail} to ${newEmail}`);
        } else {
            console.log(`Could not find user with email: ${oldEmail}`);
        }

    } catch (error) {
        console.error("Error:", error);
    } finally {
        await mongoose.disconnect();
    }
}

updateAdminEmail();
