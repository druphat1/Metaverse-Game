"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const e = require("express");
const userRouter = e.Router();
userRouter.post("/metadata", (req, res) => {
    res.send("Metadata saved");
});
userRouter.get("/api/v1/user/metadata/bulk", (req, res) => {
    res.send("Bulk metadata");
});
//# sourceMappingURL=user.js.map