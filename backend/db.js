const { Pool } = require("pg");

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "gestoque",
  password: "gui100306",
  port: 5432,
});

module.exports = pool;