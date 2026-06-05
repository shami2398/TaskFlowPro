const Project = require("../models/Project");

const createProject = async (req,res)=>{
  try{

    const {name,description}=req.body;

    const project=await Project.create({
      name,
      description,
      owner:req.user._id,
      members:[req.user._id]
    });

    res.status(201).json(project);

  }catch(error){
    res.status(500).json({
      message:error.message
    });
  }
};

const getProjects = async (req,res)=>{
  try{

    const projects=await Project.find()
      .populate("owner","name email")
      .populate("members","name email");

    res.json(projects);

  }catch(error){
    res.status(500).json({
      message:error.message
    });
  }
};

const addMember = async (req,res)=>{
  try{

    const project=await Project.findById(
      req.params.id
    );

    if(!project){
      return res.status(404).json({
        message:"Project not found"
      });
    }

    const {userId}=req.body;

    if(
      !project.members.includes(userId)
    ){
      project.members.push(userId);
    }

    await project.save();

    const updatedProject=
      await Project.findById(project._id)
      .populate("owner","name email")
      .populate("members","name email");

    res.json(updatedProject);

  }catch(error){
    res.status(500).json({
      message:error.message
    });
  }
};

module.exports={
  createProject,
  getProjects,
  addMember
};