import axios from "axios";
import pkg from "pg";
import dotenv from "dotenv";
import redis from "redis";

dotenv.config();
const { Pool } = pkg;
const pool = new Pool();

const client = redis.createClient({
  url: `redis://${process.env.REDIS_HOST}:${process.env.REDIS_PORT}`
});
await client.connect();

async function fetchData() {
  try {
    const res = await axios.get(process.env.DATA_GOV_API);
    const rows = res.data.records || [];

    for (const row of rows) {
      const { district_name, month, year, total_households, total_persondays, avg_wage } = row;

      await pool.query(
        `INSERT INTO district_data (district_name, month, year, total_households, total_persondays, avg_wage)
         VALUES ($1, $2, $3, $4, $5, $6)`,
        [district_name, month, year, total_households, total_persondays, avg_wage]
      );
    }

    await client.set("district_cache", JSON.stringify(rows), { EX: 3600 });
    console.log("✅ ETL completed successfully");
  } catch (err) {
    console.error("❌ ETL error:", err.message);
  }
}

fetchData().then(() => process.exit());
