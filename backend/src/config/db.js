const sql = require('mssql');
require('dotenv').config();

const serverFull = process.env.DB_SERVER || 'localhost';
const [serverName, instanceName] = serverFull.includes('\\') 
  ? serverFull.split('\\') 
  : [serverFull, null];

const config = {
  server: serverName,
  database: process.env.DB_DATABASE,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  options: {
    encrypt: true,
    trustServerCertificate: process.env.DB_TRUST_SERVER_CERTIFICATE === 'true',
  },
  pool: {
    max: 10,
    min: 0,
    idleTimeoutMillis: 30000,
  },
};

if (instanceName) {
  config.options.instanceName = instanceName;
}

let pool = null;

async function getPool() {
  if (!pool) {
    pool = await sql.connect(config);
    console.log(`Conectado a SQL Server: ${serverFull}`);
  }
  return pool;
}

async function query(sqlString, params = {}) {
  const pool = await getPool();
  const request = pool.request();
  
  Object.keys(params).forEach(key => {
    request.input(key, params[key]);
  });
  
  return await request.query(sqlString);
}

module.exports = { sql, getPool, query };
