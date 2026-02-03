import nodemailer from 'nodemailer';

// Resolve environment variables with fallbacks
const smtpUser = process.env.SMTP_USER || process.env.EMAIL_USER;
// Remove any potential whitespace from the password just in case
const rawPass = process.env.SMTP_PASS || process.env.EMAIL_PASS;
const smtpPass = rawPass ? rawPass.trim() : undefined;

// Auto-detect Gmail defaults if not explicitly set
const smtpHost = process.env.SMTP_HOST || (smtpUser?.includes('gmail') ? 'smtp.gmail.com' : "smtp.mailtrap.io");
const smtpPort = process.env.SMTP_PORT || (smtpUser?.includes('gmail') ? "465" : "2525"); // Try port 465 with secure: true for Gmail

console.log("--- Email Debug Info ---");
console.log("SMTP User:", smtpUser);
console.log("SMTP Pass Length:", smtpPass ? smtpPass.length : "undefined");
console.log("SMTP Host:", smtpHost);
console.log("SMTP Port:", smtpPort);
console.log("Env Source (User):", process.env.SMTP_USER ? "SMTP_USER" : "EMAIL_USER");
console.log("------------------------");

const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: parseInt(smtpPort),
    secure: smtpPort === "465", // Use secure connection for port 465
    auth: {
        user: smtpUser,
        pass: smtpPass,
    },
});

export async function sendEmail({ to, subject, html, replyTo }: { to: string; subject: string; html: string; replyTo?: string }) {
    if (!smtpUser) {
        console.log(`\n[Mock Email] To: ${to}\nSubject: ${subject}\nHTML Length: ${html.length}\n(Configure EMAIL_USER & EMAIL_PASS or SMTP options to send real emails)\n`);
        return;
    }

    try {
        await transporter.sendMail({
            from: `"Drivaq Support" <${smtpUser}>`,
            to,
            replyTo,
            subject,
            html,
        });
        console.log(`[Email] Sent to ${to}: ${subject}`);
    } catch (error) {
        console.error(`[Email] Failed to send to ${to}:`, error);
    }
}

// Check 'Customer Job Payments' conversation history for design inspiration if needed, 
// using simple inline styles for maximum compatibility.

export const EMAIL_TEMPLATES = {
    driverRegister: (user: any) => `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
        <h1 style="color: #110028;">Driver Registration Received</h1>

        <p>Hi ${user.name || 'Driver'},</p>

        <p>
            Thank you for registering as a driver with <strong>Drivaq</strong>.
            Your account has been successfully created and is currently
            <strong>pending approval</strong> by our admin team.
        </p>

        <div style="background: #f4f4f4; padding: 15px; border-radius: 8px; margin: 20px 0;">
            <p><strong>Status:</strong> Pending Admin Approval</p>
        </div>

        <p>
            Once your account is reviewed and approved, you will receive another
            email notifying you that you can start accepting rides.
        </p>

        <p>
            If you have any questions or need to update your information, feel free
            to contact our support team.
        </p>
        </div>
    `,
    driverApprove: (user: any) => `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
        <h1 style="color: #110028;">Driver Registration Approved</h1>

        <p>Hi ${user.name || 'Driver'},</p>

        <p>
            Your driver registration has been approved by our admin team.
            You can now start accepting rides.
        </p>

        <div style="background: #f4f4f4; padding: 15px; border-radius: 8px; margin: 20px 0;">
            <p><strong>Status:</strong> Approved</p>
        </div>

        <p>
            If you have any questions or need to update your information, feel free
            to contact our support team.
        </p>
        </div>
    `,
    driverReject: (user: any) => `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
        <h1 style="color: #110028;">Driver Registration Rejected</h1>

        <p>Hi ${user.name || 'Driver'},</p>

        <p>
            Your driver registration has been rejected by our admin team.
        </p>

        <div style="background: #f4f4f4; padding: 15px; border-radius: 8px; margin: 20px 0;">
            <p><strong>Status:</strong> Rejected</p>
        </div>

        <p style="margin: 20px 0;">Reason: ${user.declineReason}</p>

        <p style="margin: 20px 0;">
            If you have any questions or need to update your information, feel free
            to contact our support team.
        </p>
        </div>
    `,
    jobConfirmation: (job: any) => `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
            <h1 style="color: #110028;">Booking Confirmed</h1>
            <p>Hi ${job.customerName || 'Customer'},</p>
            <p>Your vehicle recovery booking has been confirmed.</p>
            <div style="background: #f4f4f4; padding: 15px; border-radius: 8px; margin: 20px 0;">
                <p><strong>Job ID:</strong> ${job._id}</p>
                <p><strong>Pickup:</strong> ${job.pickupLocation}</p>
                <p><strong>Dropoff:</strong> ${job.dropoffLocation}</p>
                <p><strong>Vehicle:</strong> ${job.vehicleDetails?.make} ${job.vehicleDetails?.model} (${job.vehicleDetails?.registration})</p>
                <p><strong>Price:</strong> £${job.price}</p>
            </div>
            <p>We are currently locating a nearby driver for you. You will receive another email once a driver is assigned.</p>
            <a href="${process.env.NEXT_PUBLIC_APP_URL}/customer/track/${job._id}" style="display: inline-block; background: #110028; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;">Track Booking</a>
        </div>
    `,
    driverAssigned: (job: any, driverName: string) => `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
            <h1 style="color: #110028;">Driver Assigned</h1>
            <p>Good news! A driver is on their way.</p>
            <div style="background: #e6f7ff; padding: 15px; border-radius: 8px; margin: 20px 0;">
                <p><strong>Driver:</strong> ${driverName}</p>
                <p><strong>Job ID:</strong> ${job._id}</p>
            </div>
            <p>You can track their live location here:</p>
            <a href="${process.env.NEXT_PUBLIC_APP_URL}/customer/track/${job._id}" style="display: inline-block; background: #5D7DF3; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;">Track Driver</a>
        </div>
    `,
    jobCompleted: (job: any) => `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
            <h1 style="color: #110028;">Job Completed & Receipt</h1>
            <p>Your recovery job has been successfully completed.</p>
            <div style="border: 1px solid #ddd; padding: 20px; border-radius: 8px; margin: 20px 0;">
                <h3 style="margin-top: 0;">Payment Receipt</h3>
                <p><strong>Total Paid:</strong> £${job.price}</p>
                <hr>
                <p style="font-size: 0.9em; color: #666;">Service: Vehicle Recovery<br>Date: ${new Date().toLocaleDateString()}</p>
            </div>
            <p>Thank you for using Drivaq!</p>
        </div>
    `,
    jobCancelled: (job: any) => `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
            <h1 style="color: #d32f2f;">Booking Cancelled</h1>
            <p>Your booking (ID: ${job._id}) has been cancelled.</p>
            <p>If you have already paid, a refund will be processed shortly (typically takes 5-10 business days).</p>
            <p>If you need to re-book, please visit our website.</p>
            <a href="${process.env.NEXT_PUBLIC_APP_URL}/customer/booking" style="display: inline-block; background: #110028; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;">Book Again</a>
        </div>
    `,
    newJobAvailable: (job: any) => `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
            <h1 style="color: #110028;">New Job Alert!</h1>
            <p>A new recovery job is available near you.</p>
            <div style="background: #e6f7ff; padding: 15px; border-radius: 8px; margin: 20px 0;">
                <p><strong>Pickup:</strong> ${job.pickup}</p>
                <p><strong>Vehicle:</strong> ${job.vehicleType}</p>
                <p><strong>Est. Earnings:</strong> £${job.price}</p>
            </div>
            <p>Log in now to accept it before it's gone!</p>
            <a href="${process.env.NEXT_PUBLIC_APP_URL}/driver/active-jobs" style="display: inline-block; background: #5D7DF3; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;">View Jobs</a>
        </div>
    `,
    jobCancelledDriver: (job: any) => `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
            <h1 style="color: #d32f2f;">Job Cancelled</h1>
            <p>The job (ID: ${job._id}) you accepted has been cancelled by the customer.</p>
            <p>You may be eligible for a cancellation fee if you were already en route.</p>
            <p>Please check your dashboard for details.</p>
        </div>
    `,
    supportEmail: (data: any) => `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
            <h1 style="color: #110028;">New Support Inquiry</h1>
            <p><strong>From:</strong> ${data.firstName} ${data.lastName}</p>
            <p><strong>Email:</strong> ${data.contactEmail}</p>
            <p><strong>Phone:</strong> ${data.countryCode} ${data.phoneNumber}</p>
            <p><strong>User Login Email:</strong> ${data.loginEmail}</p>
            
            <div style="background: #f9f9f9; padding: 15px; border-radius: 5px; margin-top: 20px; border: 1px solid #eee;">
                <h3 style="margin-top: 0; color: #333;">Query:</h3>
                <p style="white-space: pre-wrap; margin-bottom: 0; color: #555;">${data.message || 'No message provided.'}</p>
            </div>

            <hr style="margin-top: 20px; border: 0; border-top: 1px solid #ddd;">
            <p style="color: #888; font-size: 12px;">This inquiry was submitted via the <strong>${data.source || 'App'}</strong>'s "Contact Support" form.</p>
        </div>
    `
};
