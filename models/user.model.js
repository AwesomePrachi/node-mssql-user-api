import { DataTypes } from "sequelize";
import sequelize from "../config/db.config.js";

const User = sequelize.define(
    "User",
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },

        name: {
            type: DataTypes.STRING(100),
            allowNull: false,
        },

        email: {
            type: DataTypes.STRING(150),
            allowNull: false,
            unique: true,
            validate: {
                isEmail: {
                    msg: "Email must be a valid email address",
                },
            },
        },
        phone: {
            type: DataTypes.STRING(10),
            allowNull: false,
            unique: true,
            validate: {
                is: {
                    args: /^[0-9]{10}$/,
                    msg: "Phone number must be exactly 10 digits",
                },
            },
        }
    },
    {
        tableName: "users",
        timestamps: true,
        createdAt: "created_at",
        updatedAt: false,
    }
)

export default User
