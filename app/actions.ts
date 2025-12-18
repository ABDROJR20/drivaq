"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function getAvailableJobs() {
    try {
        const jobs = await prisma.job.findMany({
            where: {
                status: "AVAILABLE",
            },
        });
        return jobs;
    } catch (error) {
        console.error("Error fetching jobs:", error);
        return [];
    }
}

export async function getActiveJobs() {
    try {
        const jobs = await prisma.job.findMany({
            where: {
                status: "ACCEPTED",
            },
        });
        return jobs;
    } catch (error) {
        console.error("Error fetching active jobs:", error);
        return [];
    }
}

export async function rejectJob(jobId: string) {
    try {
        // In a real app, you might want to mark it as rejected for a specific driver
        // For now, we'll just hide it or mark it as REJECTED globally
        await prisma.job.update({
            where: { id: jobId },
            data: { status: "REJECTED" },
        });
        revalidatePath("/driver/job-search");
        return { success: true };
    } catch (error) {
        console.error("Error rejecting job:", error);
        return { success: false, error: "Failed to reject job" };
    }
}

export async function acceptJob(jobId: string) {
    try {
        await prisma.job.update({
            where: { id: jobId },
            data: { status: "ACCEPTED" },
        });
        revalidatePath("/driver/job-search");
        revalidatePath("/driver/active-jobs");
        return { success: true };
    } catch (error) {
        console.error("Error accepting job:", error);
        return { success: false, error: "Failed to accept job" };
    }
}

export async function resetAndSeedJobs() {
    // Clear existing to restore the "demo" state the user expects
    await prisma.job.deleteMany({});

    await prisma.job.createMany({
        data: [
            {
                title: "Downtown to Airport",
                company: "Premium Rides Inc",
                distance: "12 miles",
                time: "35min",
                rating: "4.9",
                pickup: "123 Main Street, Downtown",
                dropoff: "International Airport",
                price: "£24.50",
                applicants: 3,
                reg: "44652",
                vehicleType: "Recovery Truck"
            },
            {
                title: "Downtown to Airport",
                company: "Premium Rides Inc",
                distance: "12 miles",
                time: "35min",
                rating: "4.9",
                pickup: "123 Main Street, Downtown",
                dropoff: "International Airport",
                price: "£24.50",
                applicants: 3,
                reg: "44652",
                vehicleType: "Recovery Truck"
            },
            {
                title: "Downtown to Airport",
                company: "Premium Rides Inc",
                distance: "12 miles",
                time: "35min",
                rating: "4.9",
                pickup: "123 Main Street, Downtown",
                dropoff: "International Airport",
                price: "£24.50",
                applicants: 3,
                reg: "44652",
                vehicleType: "Recovery Truck"
            },
            {
                title: "Downtown to Airport",
                company: "Premium Rides Inc",
                distance: "12 miles",
                time: "35min",
                rating: "4.9",
                pickup: "123 Main Street, Downtown",
                dropoff: "International Airport",
                price: "£24.50",
                applicants: 3,
                reg: "44652",
                vehicleType: "Recovery Truck"
            }
        ]
    });
    revalidatePath("/driver/job-search");
}

export async function createActiveJob(jobData: any) {
    console.log("Creating job with data:", jobData);
    try {
        await prisma.job.create({
            data: {
                title: jobData.title,
                company: jobData.company,
                distance: jobData.distance,
                time: jobData.time,
                rating: jobData.rating,
                pickup: jobData.pickup,
                dropoff: jobData.dropoff,
                price: jobData.price,
                applicants: jobData.applicants,
                reg: jobData.reg,
                vehicleType: jobData.vehicleType,
                status: "ACCEPTED"
            }
        });
        revalidatePath("/driver/active-jobs");
        return { success: true };
    } catch (error) {
        console.error("Error creating active job:", error);
        return { success: false, error: String(error) };
    }
}
