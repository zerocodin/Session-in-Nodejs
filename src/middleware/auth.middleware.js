const isAuthencticated = (req, res, next) => {
	if (req.session && req.session.userId) {
		return next();
	}

	return res
		.status(401)
		.json({
			message: "You must be logged in to accesss this",
			success: false,
		})
};

const isGuest = (req, res, next) => {
	if (req.session && req.session.userId) {
		return res.status(400).json({
			message: "You are already logged in",
			success: false,
		});
	}

	return next();
};

module.exports = {
	isAuthencticated,
	isGuest,
};
