
const mongoose = require('mongoose');


const MONGODB_URI = "mongodb+srv://moizali2577_db_user:3AtOtkaD2n2QwgzG@cluster0.bsaxbc9.mongodb.net/Drivaq?appName=Cluster0";

async function updateAdminEmail() {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log("Connected to DB");

        const UserSchema = new mongoose.Schema({}, { strict: false });
        const User = mongoose.model('User', UserSchema);

        const newEmail = "drivaqa@gmail.com";

        const result = await User.findOneAndUpdate(
            { role: 'admin' }, 
            { $set: { email: newEmail } },
            { new: true }
        );

        if (result) {
            console.log(`Successfully updated admin email to ${newEmail}`);
            console.log(`Admin ID: ${result._id}`);
        } else {
            console.log(`Could not find any admin user.`);
        }

    } catch (error) {
        console.error("Error:", error);
    } finally {
        await mongoose.disconnect();
    }
}

updateAdminEmail();
