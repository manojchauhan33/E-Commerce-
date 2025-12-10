const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
require("dotenv").config();

const connectDB = require("./config/db");
const router = require("./routes");
const webhookHandler = require("./controller/order/webhooks");

const app = express();

const corsOptions = {
  origin: process.env.CLIENT_URL,
  credentials: true,
};
app.use(cors(corsOptions));


app.post("/api/webhook", express.raw({ type: "application/json" }), webhookHandler);


app.use(express.json({ limit: "10mb" }));
app.use(cookieParser());

app.use("/api", router);

const PORT = process.env.PORT || 8080;

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log("Database Connected");
      console.log(`Server Running on Port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("DB Connection Failed:", err.message);
  });
