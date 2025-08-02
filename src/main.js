import express from "express";
import router from "./routes/file.routes.js";

const app = express();

const PORT = 3000;

app.use(express.json());

app.use("/file", router);

app.listen(PORT, () => console.log("Server running on port :", PORT));
