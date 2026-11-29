const session = require("express-session");
const { MongoStore } = require("connect-mongo");

const createSession = () => {
	return session({
		// secret from env file for session ID
		secret: process.env.SESSION_SECRET,

		// wait until some thing changes
		resave: false,

		// wait until something is stored
		saveUninitialized: false,

		// storing session in database
		store: MongoStore.create ({
			mongoUrl: process.env.MONGO_URI,
			collectionName: "sessions",
			ttl: 7 * 26 * 60 * 60, // 7 days
			autoRemove: "native",
		}),

		// sending cookies to client
		cookie: {
			httpOnly: true,
			secure: false,
			maxAge: 7 * 26 * 60 * 60 * 1000, // 7 days
			sameSite: "lax",
		},

		// cookie name in brower site
		name: "connect.sid",
	});
};

module.exports = createSession;
