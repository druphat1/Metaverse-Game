const express = require("express");
const router = express.Router();

router.post("/signup", (req: any, res:any) => {
  res.json({message : "Signup"});
});
router.post("/signin", (req: any, res: any) => {
  res.json({message : "Signin"});
});
router.get("/elements",(req:any,res:any)=>{
    
});
router.get("/avatars",(req:any,res:any)=>{
    
});
router.use("/user",userRouter);
router.use("/space",spaceRouter);
router.use("/admin",adminRouter);
module.exports = router;