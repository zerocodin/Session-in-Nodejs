const bcrypt = require("bcrypt");

const User = require("../model/user.model");

const register = async (req, res) => {
	try {
		const { name, email, password } = req.body;

		// basic validation
		if (!name || !email || !password) {
			return res.status(400).json({
				message: "All field must need to be filled",
				success: false,
			});
		}

		// checking existing account
		const existingUser = await User.findOne({ email: email.toLowerCase() });

		if (existingUser) {
			return res.status(409).json({
				message: "user already exits",
				success: false,
			});
		}

		//checking password length
		if (password.length < 6) {
			return res.status(400).json({
				message: "Passwrod must be at least 6 character",
				success: false,
			});
		}

		// hashing password
		const hashPassword = await bcrypt.hash(password, 10);

		// creating new user
		const user = await User.create({
			name,
			email,
			password: hashPassword,
		});

		return res.status(201).json({
			message: "account created successfully",
			success: true,
		});
	} catch (error) {
		console.log("Registration error:", error.message);
		return res.status(500).json({
			message: "Internal server problem",
			success: false,
		});
	}
};

const login = async (req, res) => {
	try {
		const { email, password } = req.body;

		// basic validation
		if (!email || !password) {
			return res.status(400).json({
				message: "both filed are required",
				success: false,
			});
		}

		// find user
		const user = await User.findOne({ email: email.toLowerCase() }).select(
			"+password",
		);

		if (!user) {
			return res.status(404).json({
				message: "Invalid credentials",
				success: false,
			});
		}

		// checking password
		const isMatch = await bcrypt.compare(password, user.password);

		if (!isMatch) {
			return res.status(404).json({
				message: "Invalid credentials",
				success: false,
			});
		}

		// create new session
		req.session.userId = user._id.toString();
		req.session.user = {
			id: user._id,
			email: user.email,
		};

		return res.status(200).json({
			message: "Login successful",
			user:{
				id:user._id,
				name:user.name,
				email:user.email,
			},
			success: true,
		});
	} catch (error) {
		console.log("Internal server problem :", error.message);
		return res.status(500).json({
			message: "Internal server error",
			success: false,
		});
	}
};

const logout = (req, res) => {
	return req.session.destroy((err) => {
		if (err) {
			console.error("Logout error :", err.message);
			return res.status(500).json({
				message: "Could not log out",
				success: false,
			});
		}

        res.clearCookie('connect.sid')
        return res.status(200).json({
            message:'log out successful',
            success:true,
        })
	});
};

module.exports = {
	register,
    login,
    logout
};
