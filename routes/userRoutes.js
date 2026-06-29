const express = require("express");
const router = express.Router();

const user = require("../controllers/userController");

router.get("/", user.index);

router.get("/add", user.addPage);

router.post("/add", user.store);

router.get("/edit/:id", user.editPage);

router.post("/update/:id", user.update);

router.get("/delete/:id", user.destroy);

module.exports = router;