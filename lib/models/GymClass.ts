import mongoose, { Schema, model, models } from "mongoose";

const GymClassSchema = new Schema(
    {
        name: { type: String, required: true }, // e.g., "Zumba", "Yoga", "CrossFit"
        instructor: { type: String, required: true },
        date: { type: String, required: true }, // YYYY-MM-DD
        time: { type: String, required: true }, // e.g., "06:00 AM"
        capacity: { type: Number, required: true },
        attendees: [{ type: Schema.Types.ObjectId, ref: 'Member' }], // List of Member IDs who booked
    },
    { timestamps: true }
);

if (models.GymClass) {
    delete models.GymClass;
}

const GymClass = model("GymClass", GymClassSchema);
export default GymClass;
