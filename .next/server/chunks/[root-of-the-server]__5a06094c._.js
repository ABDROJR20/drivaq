module.exports=[24361,(e,r,o)=>{r.exports=e.x("util",()=>require("util"))},14747,(e,r,o)=>{r.exports=e.x("path",()=>require("path"))},54799,(e,r,o)=>{r.exports=e.x("crypto",()=>require("crypto"))},21517,(e,r,o)=>{r.exports=e.x("http",()=>require("http"))},24836,(e,r,o)=>{r.exports=e.x("https",()=>require("https"))},33405,(e,r,o)=>{r.exports=e.x("child_process",()=>require("child_process"))},92509,(e,r,o)=>{r.exports=e.x("url",()=>require("url"))},22734,(e,r,o)=>{r.exports=e.x("fs",()=>require("fs"))},6461,(e,r,o)=>{r.exports=e.x("zlib",()=>require("zlib"))},88947,(e,r,o)=>{r.exports=e.x("stream",()=>require("stream"))},4446,(e,r,o)=>{r.exports=e.x("net",()=>require("net"))},46786,(e,r,o)=>{r.exports=e.x("os",()=>require("os"))},55004,(e,r,o)=>{r.exports=e.x("tls",()=>require("tls"))},87379,e=>{"use strict";var r=e.i(32707);let o=process.env.SMTP_USER||process.env.EMAIL_USER,i=process.env.SMTP_PASS||process.env.EMAIL_PASS,t=i?i.trim():void 0,s=process.env.SMTP_HOST||(o?.includes("gmail")?"smtp.gmail.com":"smtp.mailtrap.io"),a=process.env.SMTP_PORT||(o?.includes("gmail")?"465":"2525");console.log("--- Email Debug Info ---"),console.log("SMTP User:",o),console.log("SMTP Pass Length:",t?t.length:"undefined"),console.log("SMTP Host:",s),console.log("SMTP Port:",a),console.log("Env Source (User):",process.env.SMTP_USER?"SMTP_USER":"EMAIL_USER"),console.log("------------------------");let n=r.default.createTransport({host:s,port:parseInt(a),secure:"465"===a,auth:{user:o,pass:t}});async function p({to:e,subject:r,html:i,replyTo:t}){if(!o)return void console.log(`
[Mock Email] To: ${e}
Subject: ${r}
HTML Length: ${i.length}
(Configure EMAIL_USER & EMAIL_PASS or SMTP options to send real emails)
`);try{await n.sendMail({from:`"Drivaq Support" <${o}>`,to:e,replyTo:t,subject:r,html:i}),console.log(`[Email] Sent to ${e}: ${r}`)}catch(r){console.error(`[Email] Failed to send to ${e}:`,r)}}e.s(["EMAIL_TEMPLATES",0,{driverRegister:e=>`
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
        <h1 style="color: #110028;">Driver Registration Received</h1>

        <p>Hi ${e.name||"Driver"},</p>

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
    `,driverApprove:e=>`
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
        <h1 style="color: #110028;">Driver Registration Approved</h1>

        <p>Hi ${e.name||"Driver"},</p>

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
    `,driverReject:e=>`
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
        <h1 style="color: #110028;">Driver Registration Rejected</h1>

        <p>Hi ${e.name||"Driver"},</p>

        <p>
            Your driver registration has been rejected by our admin team.
        </p>

        <div style="background: #f4f4f4; padding: 15px; border-radius: 8px; margin: 20px 0;">
            <p><strong>Status:</strong> Rejected</p>
        </div>

        <p style="margin: 20px 0;">Reason: ${e.declineReason}</p>

        <p style="margin: 20px 0;">
            If you have any questions or need to update your information, feel free
            to contact our support team.
        </p>
        </div>
    `,jobConfirmation:e=>`
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
            <h1 style="color: #110028;">Booking Confirmed</h1>
            <p>Hi ${e.customerName||"Customer"},</p>
            <p>Your vehicle recovery booking has been confirmed.</p>
            <div style="background: #f4f4f4; padding: 15px; border-radius: 8px; margin: 20px 0;">
                <p><strong>Job ID:</strong> ${e._id}</p>
                <p><strong>Pickup:</strong> ${e.pickupLocation}</p>
                <p><strong>Dropoff:</strong> ${e.dropoffLocation}</p>
                <p><strong>Vehicle:</strong> ${e.vehicleDetails?.make} ${e.vehicleDetails?.model} (${e.vehicleDetails?.registration})</p>
                <p><strong>Price:</strong> \xa3${e.price}</p>
            </div>
            <p>We are currently locating a nearby driver for you. You will receive another email once a driver is assigned.</p>
            <a href="https://drivaq.islpulse.com/customer/track/${e._id}" style="display: inline-block; background: #110028; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;">Track Booking</a>
        </div>
    `,driverAssigned:(e,r)=>`
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
            <h1 style="color: #110028;">Driver Assigned</h1>
            <p>Good news! A driver is on their way.</p>
            <div style="background: #e6f7ff; padding: 15px; border-radius: 8px; margin: 20px 0;">
                <p><strong>Driver:</strong> ${r}</p>
                <p><strong>Job ID:</strong> ${e._id}</p>
            </div>
            <p>You can track their live location here:</p>
            <a href="https://drivaq.islpulse.com/customer/track/${e._id}" style="display: inline-block; background: #5D7DF3; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;">Track Driver</a>
        </div>
    `,jobCompleted:e=>`
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
            <h1 style="color: #110028;">Job Completed & Receipt</h1>
            <p>Your recovery job has been successfully completed.</p>
            <div style="border: 1px solid #ddd; padding: 20px; border-radius: 8px; margin: 20px 0;">
                <h3 style="margin-top: 0;">Payment Receipt</h3>
                <p><strong>Total Paid:</strong> \xa3${e.price}</p>
                <hr>
                <p style="font-size: 0.9em; color: #666;">Service: Vehicle Recovery<br>Date: ${new Date().toLocaleDateString()}</p>
            </div>
            <p>Thank you for using Drivaq!</p>
        </div>
    `,jobCancelled:e=>`
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
            <h1 style="color: #d32f2f;">Booking Cancelled</h1>
            <p>Your booking (ID: ${e._id}) has been cancelled.</p>
            <p>If you have already paid, a refund will be processed shortly (typically takes 5-10 business days).</p>
            <p>If you need to re-book, please visit our website.</p>
            <a href="https://drivaq.islpulse.com/customer/booking" style="display: inline-block; background: #110028; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;">Book Again</a>
        </div>
    `,newJobAvailable:e=>`
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
            <h1 style="color: #110028;">New Job Alert!</h1>
            <p>A new recovery job is available near you.</p>
            <div style="background: #e6f7ff; padding: 15px; border-radius: 8px; margin: 20px 0;">
                <p><strong>Pickup:</strong> ${e.pickup}</p>
                <p><strong>Vehicle:</strong> ${e.vehicleType}</p>
                <p><strong>Est. Earnings:</strong> \xa3${e.price}</p>
            </div>
            <p>Log in now to accept it before it's gone!</p>
            <a href="https://drivaq.islpulse.com/driver/active-jobs" style="display: inline-block; background: #5D7DF3; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;">View Jobs</a>
        </div>
    `,jobCancelledDriver:e=>`
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
            <h1 style="color: #d32f2f;">Job Cancelled</h1>
            <p>The job (ID: ${e._id}) you accepted has been cancelled by the customer.</p>
            <p>You may be eligible for a cancellation fee if you were already en route.</p>
            <p>Please check your dashboard for details.</p>
        </div>
    `,supportEmail:e=>`
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
            <h1 style="color: #110028;">New Support Inquiry</h1>
            <p><strong>From:</strong> ${e.firstName} ${e.lastName}</p>
            <p><strong>Email:</strong> ${e.contactEmail}</p>
            <p><strong>Phone:</strong> ${e.countryCode} ${e.phoneNumber}</p>
            <p><strong>User Login Email:</strong> ${e.loginEmail}</p>
            
            <div style="background: #f9f9f9; padding: 15px; border-radius: 5px; margin-top: 20px; border: 1px solid #eee;">
                <h3 style="margin-top: 0; color: #333;">Query:</h3>
                <p style="white-space: pre-wrap; margin-bottom: 0; color: #555;">${e.message||"No message provided."}</p>
            </div>

            <hr style="margin-top: 20px; border: 0; border-top: 1px solid #ddd;">
            <p style="color: #888; font-size: 12px;">This inquiry was submitted via the <strong>${e.source||"App"}</strong>'s "Contact Support" form.</p>
        </div>
    `},"sendEmail",()=>p])}];

//# sourceMappingURL=%5Broot-of-the-server%5D__5a06094c._.js.map