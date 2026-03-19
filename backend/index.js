const express = require("express");
const cors = require("cors");
const sequelize = require("./config/database");
const noteRoutes = require("./routes/noteRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// Main Route
app.use("/api/notes", noteRoutes);

const port = process.env.PORT || 3000;

sequelize.sync().then(() => {
  console.log("Mantap, backend sudah berhasil berjalan!");
  app.listen(port, () => console.log(`Server running on port ${port}`));
}).catch(err => {
  console.error("Failed to sync database: " + err.message);
});
