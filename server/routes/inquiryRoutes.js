const express = require("express");
const Inquiry = require("../models/Inquiry");

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const inquiry = await Inquiry.create(req.body);

    return res.status(201).json({
      success: true,
      message: "Inquiry submitted successfully.",
      data: {
        id: inquiry._id,
        fullName: inquiry.fullName,
        email: inquiry.email
      }
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      const message = Object.values(error.errors)
        .map((item) => item.message)
        .join(" ");

      return res.status(400).json({
        success: false,
        message
      });
    }

    console.error("Inquiry submission failed:", error);
    return res.status(500).json({
      success: false,
      message: "An unexpected error occurred while submitting the inquiry."
    });
  }
});

module.exports = router;
