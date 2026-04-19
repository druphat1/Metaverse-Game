import e = require("express");

const userRouter = e.Router();

userRouter.post("/metadata", (req: any, res: any) => {
    res.send("Metadata saved");
});

userRouter.get("/api/v1/user/metadata/bulk", (req: any, res: any) => {
    res.send("Bulk metadata");
});