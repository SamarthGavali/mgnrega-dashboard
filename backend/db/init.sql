CREATE TABLE IF NOT EXISTS district_data (
  id SERIAL PRIMARY KEY,
  district_name VARCHAR(100),
  month VARCHAR(20),
  year INT,
  total_households INT,
  total_persondays NUMERIC,
  avg_wage NUMERIC,
  updated_at TIMESTAMP DEFAULT NOW()
);
