import mongoose from "mongoose";

const incidentSchema = new mongoose.Schema(
  {
    logId: { type: mongoose.Schema.Types.ObjectId, ref: "Log", required: false },
    risk: { type: String, required: true, enum: ["Low", "Medium", "High"] },
    status: {
      type: String,
      enum: ["Open", "Investigating", "Resolved"],
      default: "Open"
    }
  },
  { timestamps: true }
);

incidentSchema.set("toJSON", {
  virtuals: true,
  transform: (doc, ret) => {
    ret.id = ret._id.toString();
    ret.createdAt = ret.createdAt;
    delete ret._id;
    delete ret.__v;
    return ret;
  }
});

export default mongoose.model("Incident", incidentSchema);
