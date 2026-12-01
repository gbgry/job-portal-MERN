import { job } from "../models/job.model.js";

export const postJob = async (req, res) => {
  try {
    const {
      title,
      description,
      requirements,
      salary,
      location,
      jobType,
      experience,
      position,
      companyId,
    } = req.body;
    const userId = req.id;
    if (
      !title ||
      !description ||
      !requirement ||
      !salary ||
      !location ||
      !jobType ||
      !experience ||
      !position ||
      !companyId
    ) {
      return res.status(400).json({
        message: "something is missing",
        success: false,
      });
    }
    const job = await job.create({
      title,
      description,
      requirements: requirements.split(","),
      salary: Number(salary),
      location,
      experienceLevel: experience,
      position,
      company: companyId,
      created_by: userId,
    });
    return res
      .status(201)
      .json({ message: "new job creatd successfully", job, success: true });
  } catch (error) {
    console.log(error);
  }
};

export const getAllJobs = async (req, res) => {
  try {
    const keyword = req.query.keyword || "";
    // const query = {
    //   $or:[
    //     {title: {$regex:keyword, $options:"i"}},
    //     {description:{$regex:keyword,$options:"i"}}
    //   ]
    // }
    const query = {
      $or: [
        { title: { $regex: keyword, $option: "i" } },
        { description: { $regex: keyword, $option: "i" } },
      ],
    };
  } catch (error) {
    console.log(error);
  }
};
