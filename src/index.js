import dotenv from "dotenv";
dotenv.config({
  path: "./.env",
});
import app from "./app.js";
import cors from "cors";
import healthcheckroute from "./routes/healthcheck.routes.js";

const port = process.env.PORT || 3000;

app.use("/api/v1/healthcheck", healthcheckroute);

console.log("this is best");
app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.listen(port, () => {
  console.log(`Example app listening on port http://localhost:${port}`);
});

app.use(
  cors({
    origin: process.env.CORS_ORIGIN?.split(",") || "http://localhost:5173", // vite port number
    credentials: true, //access the cookies
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Authorization", "Content-Type"],
  }),
);
