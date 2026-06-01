import mongoose, { Schema, model, models } from "mongoose";

const MemberSchema = new Schema(
    {
        name: { type: String, required: true },
        phone: { type: String, required: true, unique: true },
        password: { type: String, required: true }, // Hashed
        package: { type: String, required: true },
        status: { type: String, enum: ["Active", "Expired", "Frozen"], default: "Active" },
        expiryDate: { type: Date, required: true },
    },
    { timestamps: true }
);

if (models.Member) {
    delete models.Member;
}

const Member = model("Member", MemberSchema);
export default Member;
