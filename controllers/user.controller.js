import User from "../models/user.model.js";

// create user controller
const createUser = async (req, res) => {
    try {
        const { name, email, phone } = req.body

        if (!name || !email || !phone) {
            return res.status(400).json({
                message: "All fields are required",
                error: true,
                success: false
            })
        }

        const user = await User.create({ name, email, phone })

        return res.status(201).json({
            message: "New user added successfully",
            error: false,
            success: true
        })

    } catch (error) {
        if (error.name === "SequelizeUniqueConstraintError") {
            return res.status(409).json({
                message: "Email or phone number already exists",
                error: true,
                success: false
            })
        }

        return res.status(500).json({
            message: error.message || error,
            error: true,
            success: false
        })
    }
}

// get all users controller
const getAllUsers = async (req, res) => {
    try {
        const users = await User.findAll({
            order: [["id", "DESC"]],
        })

        return res.status(200).json({
            message: "All users data fetched successfully",
            data: users,
            error: false,
            success: true
        })

    } catch (error) {
        return res.status(500).json({
            message: error.message || error,
            error: true,
            success: false
        })
    }
}

// get user by id controller
const getUserById = async (req, res) => {
    try {
        const user = await User.findByPk(req.params.id)

        if (!user) {
            return res.status(404).json({
                message: "User not found",
                error: true,
                success: false
            })
        }

        return res.status(200).json({
            message: "User details fetched successfully",
            data: user,
            error: false,
            success: true
        })

    } catch (error) {
        return res.status(500).json({
            message: error.message || error,
            error: true,
            success: false
        })
    }
}

// update user controller
const updateUser = async (req, res) => {
    try {
        const { name, email, phone } = req.body

        const user = await User.findByPk(req.params.id)

        if (!user) {
            return res.status(404).json({
                message: "User not found",
                error: true,
                success: false,
            })
        }

        user.name = name ?? user.name
        user.email = email ?? user.email
        user.phone = phone ?? user.phone

        const updateUser = await user.save()

        return res.status(200).json({
            message: "User details updated successfully",
            data: updateUser,
            error: false,
            success: true,
        })

    } catch (error) {
        if (error.name === "SequelizeUniqueConstraintError") {
            return res.status(409).json({
                message: "Email or phone number already exists",
                error: true,
                success: false,
            })
        }

        return res.status(500).json({
            message: error.message || error,
            error: true,
            success: false
        })
    }
}

// delete user contoller
const deleteUser = async (req, res) => {
    try {
        const user = await User.findByPk(req.params.id)

        if (!user) {
            return res.status(404).json({
                message: "User not found",
                error: true,
                success: false,
            })
        }

        await user.destroy()

        return res.status(200).send()

    } catch (error) {
        return res.status(500).json({
            message: error.message || error,
            error: true,
            success: false
        })
    }
}

export {
    createUser,
    getAllUsers,
    getUserById,
    updateUser,
    deleteUser,
}
