const express = require('express');
const router=express.Router();

const authRoutes = require("../router/AuthRoutes");
const userRoutes = require("../router/userRoute");
router.use("/auth", authRoutes);
router.use("/users", userRoutes);



module.exports=router;



