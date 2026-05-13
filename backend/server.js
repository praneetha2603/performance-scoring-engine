const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const scoreRoutes = require("./routes/scoreroutes");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/score", scoreRoutes);

app.get("/", (req, res) => {
    res.send("Server Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});