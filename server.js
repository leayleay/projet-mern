require("dotenv").config();
const express  = require("express");
const mongoose = require("mongoose");
const cors     = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/auth",       require("./routes/auth"));
app.use("/profils",    require("./routes/profils"));
app.use("/motdepasse", require("./routes/motdepasse"));

app.use((req, res) => res.status(404).json({ error: "Route introuvable" }));

const PORT = process.env.PORT || 5000;
mongoose.connect(process.env.MONGO_URI, { autoIndex: true })
  .then(() => app.listen(PORT, () => console.log(`🚀 http://localhost:${PORT}`)))
  .catch(err => { console.error("MongoDB ❌", err); process.exit(1); });
