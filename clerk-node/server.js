const express = require("express");
const cors = require("cors");
require("dotenv").config();
// const { clerkMiddleware } = require("@clerk/express");
const userRoutes = require("./routes/user.route");

const app = express();
app.use(express.json());

app.use(
  cors({
    origin: "*",
  })
);

// app.use(clerkMiddleware());

app.use("/users", userRoutes);

// when requireAuth() doesn't get a token (user is not authenticated), it redirects unauthenticated users to the sign-in page mehtod(get).
app.get(process.env.CLERK_SIGN_IN_URL || "/sign-in", (req, res) => {
  res.send("Sign-in page");
});
// 404 handler - this should come after all other routes
app.use((req, res) => {
  res.status(404).json({ message: `Route ${req.originalUrl} not found!` });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send("Something broke!");
});

const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`Clerk Node Server is running at http://localhost:${port}`);
});
