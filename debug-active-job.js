
const mongoose = require('mongoose');

// Using the URI from .env
const MONGODB_URI = "mongodb+srv://hafizabdullahmunawar786_db_user:YjZgvZBvebm0nY8R@cluster0.bsaxbc9.mongodb.net/?appName=Cluster0";

const jobSchema = new mongoose.Schema({
    customerEmail: String,
    status: String,
    title: String,
    createdAt: Date
}, { strict: false });

const Job = mongoose.models.Job || mongoose.model('Job', jobSchema);

async function checkJobs() {
    try {
        console.log("Connecting to DB...");
        // Append database name explicitly, effectively removing any slash issue
        // The issue before was leading slash maybe
        await mongoose.connect("mongodb+srv://hafizabdullahmunawar786_db_user:YjZgvZBvebm0nY8R@cluster0.bsaxbc9.mongodb.net/Drivaq?appName=Cluster0");
        console.log("Connected to DB:", mongoose.connection.db.databaseName);

        const jobs = await Job.find({}).sort({createdAt: -1}).limit(5);
        console.log("Last 5 jobs found:");
        jobs.forEach(job => {
            console.log(`- ID: ${job._id}, Email: ${job.customerEmail}, Status: ${job.status}, CreatedAt: ${job.createdAt}`);
        });

    } catch (error) {
        console.error("Error:", error);
    } finally {
        await mongoose.disconnect();
    }
}

checkJobs();
