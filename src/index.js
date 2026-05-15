import dotenv from "dotenv";
dotenv.config({
  path: "./.env",
});
import app from './app.js'

const port = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.listen(port, () => {
  console.log(`Example app listening on port http://localhost:${port}`);
});
