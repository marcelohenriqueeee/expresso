import express from "express";
import { env } from "./env.js";
import { Mongoose } from "mongoose";

const app = express();

app.get("/", (req, res) => {
  res.write("certo");
});

app.listen(env.PORT, () => {
  console.log("Server Runing");
});
