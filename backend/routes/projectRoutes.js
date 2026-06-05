const express=require("express");

const {
  createProject,
  getProjects,
  addMember
}=require("../controllers/projectController");

const {
  protect
}=require("../middleware/authMiddleware");

const router=express.Router();

router.post(
  "/",
  protect,
  createProject
);

router.get(
  "/",
  protect,
  getProjects
);

router.post(
  "/:id/add-member",
  protect,
  addMember
);

module.exports=router;