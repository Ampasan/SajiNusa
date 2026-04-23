const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const resepRoutes = require("./src/routes/resepRoutes");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/resep", resepRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});