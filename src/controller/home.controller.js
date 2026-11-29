const User = require("../model/user.model");

const getHome = async (req, res) => {
	try {
		const user = await User.findById(req.session.userId);

		if (!user) {
			req.session.destroy(() => {});

			return res
				.status(401)
				.json({
					message: "Session invalid, please log in again",
					success: false,
				})
		}

		return res.status(200).json({
			message: `Welcome, ${user.name}`,
			user: {
				name: user.name,
				email: user.email,
			},
			success: true,
		});
	} catch (error) {
		console.log("Internal error :", error.message);
		return res.status(500).json({
			message: "Internal server error",
			success: false,
		});
	}
};

module.exports = getHome;
