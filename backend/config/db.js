const { Sequelize } = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize(
  process.env.DB_NAME || 'blogdb',
  process.env.DB_USER || 'root',
  process.env.DB_PASSWORD || '',
  {
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 3306,
    dialect: 'mysql',
    logging: process.env.NODE_ENV === 'development' ? console.log : false,
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000,
    },
    dialectOptions:
      process.env.NODE_ENV === 'production'
        ? {
            ssl: {
              require: true,
              rejectUnauthorized: false, // for AWS RDS SSL
            },
          }
        : {},
  }
);

const connectDB = async (retries = 5) => {
  while (retries) {
    try {
      await sequelize.authenticate();
      console.log('✅ MySQL connected successfully');
      // Sync models — creates tables if they don't exist
      await sequelize.sync({ alter: false });
      console.log('✅ Database synced');
      break;
    } catch (error) {
      console.error('❌ Database connection failed. Retrying...', error.message);
      retries -= 1;
      console.log(`Retries left: ${retries}`);
      // Wait 5 seconds before retrying
      await new Promise(res => setTimeout(res, 5000));
      
      if (retries === 0) {
        console.error('❌ Could not connect to the database after multiple retries.');
        process.exit(1);
      }
    }
  }
};

module.exports = { sequelize, connectDB };
