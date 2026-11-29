const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
	{
		name: {
			type: String,
			required: [true, "Name is required"],
			trim: true,
			minlength: [3, "Name must be at least 3 characters"],
		},
		email: {
			type: String,
			trim: true,
			unique: true,
			lowercase: true,
			required: [true, "email must required"],
			match: [/^\S+@\S+\.\S+$/, "Please provide a valid email"],
		},
		password: {
			type: String,
			required: [true, "password is required"],
			minlength: [6, "enter at least 6 characters"],
			select: false,
		},
	},
	{ timestamps: true },
);

const User = mongoose.model("user", userSchema);
module.exports = User;
