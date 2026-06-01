import mongoose, { Schema, model, models } from "mongoose";

const ApplicantSchema = new Schema(
    {
        name: {
            type: String,
            required: [true, "Name is required"],
            trim: true,
            maxlength: [100, "Name cannot exceed 100 characters"],
        },
        email: {
            type: String,
            required: [true, "Email is required"],
            match: [
                /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
                "Please add a valid email",
            ],
            lowercase: true,
            trim: true,
        },
        phone: {
            type: String,
            required: [true, "Phone number is required"],
            trim: true,
            maxlength: [20, "Phone number cannot exceed 20 characters"],
        },
        fitnessGoal: {
            type: String,
            required: [true, "Fitness goal is required"],
            enum: [
                "Weight Loss",
                "Muscle Gain",
                "General Fitness",
                "CrossFit / Athlete",
                "Other",
            ],
        },
        package: {
            type: String,
            required: false,
        },
        amount: {
            type: String,
            required: false,
        },
        utr: {
            type: String,
            required: false,
        },
        status: {
            type: String,
            default: "pending",
            enum: ["pending", "reviewed", "paid", "rejected"],
        },
    },
    {
        timestamps: true, // Automatically adds createdAt and updatedAt
    }
);

// Prevent model overwrite upon hot reload, but clear it if schema changes
if (models.Applicant) {
    delete models.Applicant;
}
const Applicant = model("Applicant", ApplicantSchema);

export default Applicant;
