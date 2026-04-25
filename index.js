import express from "express";
import fetch from "node-fetch";

const app = express();

const BASE = "https://mx-prog.pro/proxy/prem/sub/";

app.get("/vip/:key", async (req, res) => {
  try {
    const key = req.params.key;

    const r = await fetch(BASE + key);
    const text = await r.text();

    res.setHeader("Cache-Control", "no-store");
    res.setHeader("Content-Type", "text/plain");

    res.send(text);
  } catch (e) {
    res.status(500).send("error");
  }
});

app.listen(8080);
