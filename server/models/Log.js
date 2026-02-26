import mongoose from "mongoose";

const logSchema = new mongoose.Schema(
  {
    type: { type: String, required: true, enum: ["login", "file_access", "network_request"] },
    message: { type: String, required: true },
    failedAttempts: { type: Number, default: 0 },
    unknownIP: { type: Boolean, default: false },
    risk: { type: String, enum: ["Low", "Medium", "High"], default: "Low" },
    matchedRule: { type: String }
  },
  { timestamps: true }
);

logSchema.set("toJSON", {
  virtuals: true,
  transform: (doc, ret) => {
    ret.id = ret._id.toString();
    ret.timestamp = ret.createdAt;
    delete ret._id;
    delete ret.__v;
    return ret;
  }
});

export default mongoose.model("Log", logSchema);
