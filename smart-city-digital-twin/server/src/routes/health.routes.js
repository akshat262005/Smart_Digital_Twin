const express = require("express");

const router = express.Router();

router.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Backend is healthy",
    server: "Running",
    mongodb: "Not Connected Yet",
    neo4j: "Not Connected Yet",
    redis: "Not Connected Yet"
  });
});

module.exports = router;