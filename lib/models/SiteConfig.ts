import mongoose, { Schema, model, models } from "mongoose";

const PackageSchema = new Schema({
    title: { type: String, required: true },
    price: { type: String, required: true },
    features: [{ type: String }],
    recommended: { type: Boolean, default: false },
    delay: { type: Number, default: 0 },
});

const SiteConfigSchema = new Schema(
    {
        // Singleton pattern: We will just have one document for the site config
        isDefault: { type: Boolean, default: true, unique: true },
        packages: [PackageSchema],
    },
    { timestamps: true }
);

if (models.SiteConfig) {
    delete models.SiteConfig;
}

const SiteConfig = model("SiteConfig", SiteConfigSchema);

export default SiteConfig;
