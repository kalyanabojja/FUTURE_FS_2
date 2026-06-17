const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const leadsRouter = require("./src/routes/leads.js");
const authRouter = require("./src/routes/auth.js");

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/leads", leadsRouter);
app.use("/api/auth", authRouter);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});