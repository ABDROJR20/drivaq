
import mongoose, { Schema, model, models } from 'mongoose';

const PricingSettingsSchema = new Schema({
    // Base Rates
    basePrice: { type: Number, default: 60 },
    includedMiles: { type: Number, default: 6 }, // £60 minimum charge implies first 6 miles included
    pricePerMile: { type: Number, default: 1.75 },

    // Commission
    commissionPercentage: { type: Number, default: 15 },

    // Return Load
    returnLoadDiscountEnabled: { type: Boolean, default: true },
    returnLoadDiscountPercentage: { type: Number, default: 20 },

    // Surcharges
    outOfHoursEnabled: { type: Boolean, default: true },
    outOfHoursPrice: { type: Number, default: 50 },

    severeWeatherEnabled: { type: Boolean, default: false },
    severeWeatherPrice: { type: Number, default: 30 },

    // Add-on services (Fixed schema for core logic compatibility)
    winch: { type: Number, default: 50 },
    specLift: { type: Number, default: 50 },
    noKeys: { type: Number, default: 30 },
    nonRolling: { type: Number, default: 30 },
    motorway: { type: Number, default: 40 },

    // Dynamic Add-ons
    customAddons: [
        {
            name: { type: String, required: true },
            price: { type: Number, required: true },
            enabled: { type: Boolean, default: true }
        }
    ],

    // Driver Settings
    driverSubscriptionPrice: { type: Number, default: 0 }, // Free for now
    driverSubscriptionPriceId: { type: String }, // Stripe Price ID
}, { timestamps: true });

const PricingSettings = models.PricingSettings || model('PricingSettings', PricingSettingsSchema);

export default PricingSettings;
