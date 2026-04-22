const mongoose = require("mongoose");

const inquirySchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, "Full name is required."],
      trim: true,
      minlength: 2,
      maxlength: 120
    },
    email: {
      type: String,
      required: [true, "Email is required."],
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, "Please provide a valid email address."]
    },
    company: {
      type: String,
      required: [true, "Company is required."],
      trim: true,
      maxlength: 150
    },
    phone: {
      type: String,
      trim: true,
      maxlength: 40
    },
    service: {
      type: String,
      required: [true, "Service area is required."],
      enum: [
        "Digital Transformation Strategy",
        "Process Automation & Workflow Design",
        "Risk, Compliance & Operational Control"
      ]
    },
    budget: {
      type: String,
      required: [true, "Estimated budget is required."],
      enum: ["Below ₦2M", "₦2M - ₦5M", "₦5M - ₦10M", "₦10M+"]
    },
    timeline: {
      type: String,
      required: [true, "Target timeline is required."],
      enum: ["Within 30 days", "Within 60 days", "Within 90 days", "Exploring options"]
    },
    projectGoal: {
      type: String,
      required: [true, "Primary goal is required."],
      trim: true,
      minlength: 10,
      maxlength: 220
    },
    message: {
      type: String,
      required: [true, "Project context is required."],
      trim: true,
      minlength: 20,
      maxlength: 2000
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Inquiry", inquirySchema);
