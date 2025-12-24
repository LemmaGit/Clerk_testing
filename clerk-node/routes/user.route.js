const { Router } = require("express");
const { requireAuth, clerkClient } = require("@clerk/express");
const { getUserName } = require("../controller/user.controller");

const router = Router();
router.get("/", async (req, res) => {
  const users = await clerkClient.users.getUserList();
  res.json(users);
});
//! When requireAuth() doesn't get a token (user is not authenticated), it redirects unauthenticated users to the sign-in page.
router.get("/protected-username", requireAuth(), (req, res) => {
  res.json(req.auth());
});

router.get("/username", requireAuth(), getUserName);

module.exports = router;
