import dbConnect from '@/lib/mongodb';
import Job from '@/models/Job';
import User from '@/models/User';
import { stripe } from '@/lib/stripe';

async function debugPayout(jobId: string) {
    await dbConnect();
    console.log(`\n--- Diagnostic for Job: ${jobId} ---`);

    const job = await Job.findById(jobId);
    if (!job) return console.log("ERROR: Job not found in DB");

    console.log(`Status: ${job.status}`);
    console.log(`Payment Status: ${job.paymentStatus}`);
    console.log(`Payout Status: ${job.payoutStatus}`);
    console.log(`Driver Payout Amount: £${job.driverPayoutAmount}`);
    console.log(`Driver Email: ${job.driverEmail}`);

    const driver = await User.findOne({ email: job.driverEmail });
    if (!driver) return console.log("ERROR: Driver not found in DB");

    console.log(`Stripe Connect ID: ${driver.stripeConnectedAccountId}`);

    if (driver.stripeConnectedAccountId) {
        try {
            console.log("Checking Stripe Account Status...");
            const account = await stripe.accounts.retrieve(driver.stripeConnectedAccountId);
            console.log(`Papyouts Enabled: ${account.payouts_enabled}`);
            console.log(`Charges Enabled: ${account.charges_enabled}`);
            console.log(`Requirements: ${account?.requirements?.currently_due?.join(', ') || 'None'}`);

            if (job.paymentStatus === 'paid' && job.payoutStatus !== 'paid') {
                console.log("\nAttempting Manual Transfer Test...");
                const transfer = await stripe.transfers.create({
                    amount: Math.round(job.driverPayoutAmount * 100),
                    currency: 'gbp',
                    destination: driver.stripeConnectedAccountId,
                    description: `MANUAL DEBUG PAYOUT ${jobId}`
                });
                console.log("SUCCESS! Transfer ID:", transfer.id);
            }
        } catch (err: any) {
            console.log("\nSTRIPE ERROR:", err.message);
        }
    }
}

const jobId = process.argv[2];
if (jobId) debugPayout(jobId).then(() => process.exit());
else console.log("Please provide a jobId");
