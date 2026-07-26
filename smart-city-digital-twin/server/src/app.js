const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");

const authRoutes = require("./routes/auth.routes");

const healthRoutes = require("./routes/health.routes");

const app = express();

app.use(cors());
app.use(helmet());
app.use(morgan("dev"));
app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Smart City Backend Running"
    });
});

app.use("/api/auth", authRoutes);
app.use("/api", healthRoutes);

module.exports = app;