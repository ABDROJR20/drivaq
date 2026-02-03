
const nodemailer = require('nodemailer');
const fs = require('fs');
const path = require('path');


const envPath = path.resolve(__dirname, '.env.local');
if (fs.existsSync(envPath)) {
    console.log(`Loading environment from ${envPath}`);
    const envConfig = require('dotenv').parse(fs.readFileSync(envPath));
    for (const k in envConfig) {
        process.env[k] = envConfig[k];
    }
} else {
    console.log("Could not find .env.local file!");
}

const smtpUser = process.env.SMTP_USER || process.env.EMAIL_USER;
const rawPass = process.env.SMTP_PASS || process.env.EMAIL_PASS;
const smtpPass = rawPass ? rawPass.trim() : undefined;

const smtpHost = process.env.SMTP_HOST || (smtpUser?.includes('gmail') ? 'smtp.gmail.com' : "smtp.mailtrap.io");
// Use strictly port 465 for this test
const smtpPort = process.env.SMTP_PORT || (smtpUser?.includes('gmail') ? "465" : "2525");

console.log("\n--- Debug Configuration ---");
console.log(`User: '${smtpUser}'`);
console.log(`Pass Length: ${smtpPass ? smtpPass.length : 0}`);
console.log(`Host: ${smtpHost} : ${smtpPort}`);
console.log("---------------------------\n");

if (!smtpUser || !smtpPass) {
    console.error("ERROR: EMAIL_USER or EMAIL_PASS not found in .env.local");
    process.exit(1);
}

const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: parseInt(smtpPort),
    secure: smtpPort === "465", 
    auth: {
        user: smtpUser,
        pass: smtpPass,
    },
});

async function main() {
    try {
        console.log("Attempting to verify connection...");
        await transporter.verify();
        console.log("✅ Connection Successful! Credentials are correct.");
        
        console.log("Attempting to send test email...");
        const info = await transporter.sendMail({
            from: `"Test Script" <${smtpUser}>`,
            to: smtpUser, // Send to self
            subject: "Test Email from Drivaq Script",
            text: "If you see this, email sending works!",
        });
        console.log("✅ Email sent: %s", info.messageId);

    } catch (error) {
        console.error("\n❌ Connection Failed!");
        console.error("Error Code:", error.code);
        console.error("Response:", error.response);
        console.error("\nMake sure:");
        console.error("1. EMAIL_USER is your full Gmail address.");
        console.error("2. EMAIL_PASS is a 16-character App Password (not your Google password).");
        console.error("3. 2-Step Verification is ENABLED on your Google Account.");
        console.error("4. You are not using a restricted strict firewall.");
    }
}

main();
