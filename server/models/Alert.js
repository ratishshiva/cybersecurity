import mongoose from "mongoose";

const alertSchema = new mongoose.Schema(
  {
    logId: { type: mongoose.Schema.Types.ObjectId, ref: "Log", required: true },
    risk: { type: String, required: true, enum: ["Low", "Medium", "High"] },
    message: { type: String, required: true }
  },
  { timestamps: true }
);

alertSchema.set("toJSON", {
  virtuals: true,
  transform: (doc, ret) => {
    ret.id = ret._id.toString();
    delete ret._id;
    delete ret.__v;
    return ret;
  }
});

export default mongoose.model("Alert", alertSchema);
