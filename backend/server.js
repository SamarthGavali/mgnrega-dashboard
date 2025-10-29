import express from "express";
import cors from "cors";
import pkg from "pg";
import redis from "redis";
import dotenv from "dotenv";

dotenv.config();
const app = express();
app.use(cors());

const { Pool } = pkg;
const pool = new Pool();

const client = redis.createClient({
  url: `redis://${process.env.REDIS_HOST}:${process.env.REDIS_PORT}`
});
await client.connect();

app.get("/api/district/:name", async (req, res) => {
  const district = req.params.name.toLowerCase();
  const cached = await client.get(district);

  if (cached) {
    console.log("⚡ Served from cache");
    return res.json(JSON.parse(cached));
  }

  const query = await pool.query(
    "SELECT * FROM district_data WHERE LOWER(district_name) = $1 ORDER BY year DESC, month DESC",
    [district]
  );

  if (query.rows.length > 0) {
    await client.set(district, JSON.stringify(query.rows), { EX: 3600 });
  }

  res.json(query.rows);
});

app.get("/", (req, res) => res.send("MGNREGA API is running"));

app.listen(process.env.PORT, () => {
  console.log(`🚀 Server running on port ${process.env.PORT}`);
});
