const express = require("express");
const fs = require("fs");
const path = require("path");

const routerUser = express.Router();
const userFilePath = path.join(__dirname, "../user.json");

// /profile route
routerUser.get("/profile", (req, res) => {
  fs.readFile(userFilePath, "utf8", (err, data) => {
    if (err) return res.status(500).json({ error: "Unable to read user file" });
    res.json(JSON.parse(data));
  });
});

// /login route
routerUser.post("/login", (req, res) => {
  const { username, password } = req.body;

  fs.readFile(userFilePath, "utf8", (err, data) => {
    if (err) return res.status(500).json({ error: "Unable to read user file" });

    const user = JSON.parse(data);

    if (username !== user.username) {
      return res.json({ status: false, message: "User Name is invalid" });
    }
    if (password !== user.password) {
      return res.json({ status: false, message: "Password is invalid" });
    }

    res.json({ status: true, message: "User Is valid" });
  });
});

// /logout route
routerUser.get("/logout/:username", (req, res) => {
  const { username } = req.params;
  res.send(`<b>${username} successfully logged out.</b>`);
});

module.exports = routerUser;
