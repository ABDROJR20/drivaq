
import mongoose, { Schema, model, models } from 'mongoose';

const PricingSettingsSchema = new Schema({
    // Base Rates
    basePrice: { type: Number, default: 45 },
    includedMiles: { type: Number, default: 0 }, // Design implies 0 or not shown, keeping it for backward compat if needed, or maybe removed from UI if not in design. Design shows just "Base Fee" and "Per-Mile Rate". Let's keep it but maybe default to 0 if not used or hide from UI. Actually design doesn't show "Included Miles". I'll keep it in schema just in case.
    pricePerMile: { type: Number, default: 2.50 },

    // Commission
    commissionPercentage: { type: Number, default: 15 },

    // Return Load
    returnLoadDiscountEnabled: { type: Boolean, default: true },
    returnLoadDiscountPercentage: { type: Number, default: 20 },

    // Surcharges
    outOfHoursEnabled: { type: Boolean, default: true },
    outOfHoursPrice: { type: Number, default: 40 },

    severeWeatherEnabled: { type: Boolean, default: false },
    severeWeatherPrice: { type: Number, default: 30 },

    // Add-on services (Fixed schema for core logic compatibility)
    winch: { type: Number, default: 50 },
    specLift: { type: Number, default: 50 },
    noKeys: { type: Number, default: 30 },
    nonRolling: { type: Number, default: 30 },
    motorway: { type: Number, default: 40 },
    // Driver Settings
    driverSubscriptionPrice: { type: Number, default: 29.99 },
    driverSubscriptionPriceId: { type: String }, // Stripe Price ID
}, { timestamps: true });

const PricingSettings = models.PricingSettings || model('PricingSettings', PricingSettingsSchema);

export default PricingSettings;
