// const express = require("express");
// const router = express.Router();

// const {
//   registerUser,
//   loginUser,
//   getUsers,
// } = require("../controllers/authController");

// router.post("/register", registerUser);
// router.post("/login", loginUser);
// router.get("/users", getUsers);

// module.exports = router;

const express = require("express");
const router = express.Router();

const {
  registerUser,
  loginUser,
} = require("../controllers/authController");

router.post("/register", registerUser);
router.post("/login", loginUser);

module.exports = router;