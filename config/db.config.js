import { Sequelize } from "sequelize";
import dotenv from "dotenv";

dotenv.config()

// configuration for sql server
const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    dialect: "mssql",
    dialectOptions: {
      options: {
        encrypt: false,    // for local dev
        trustServerCertificate: true,
      },
    },
    logging: false,    // clean console
  }
)

// creating a db connection 
export const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log("Database connected successfully")
  } catch (error) {
    console.error("DB connection failed:", error.message)
    process.exit(1)
  }
}

export default sequelize
