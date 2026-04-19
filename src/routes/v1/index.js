"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express = require("express");
const router = express.Router();
router.post("/signup", (req, res) => {
    res.json({ message: "Signup" });
});
router.post("/signin", (req, res) => {
    res.json({ message: "Signin" });
});
router.get("/elements", (req, res) => {
});
router.get("/avatars", (req, res) => {
});
router.use("/user", userRouter);
router.use("/space", spaceRouter);
router.use("/admin", adminRouter);
module.exports = router;
//# sourceMappingURL=index.js.map