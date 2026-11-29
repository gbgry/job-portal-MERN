import { job } from "../models/job.model.js";

export const postJob = async (req, res) => {
  try {
    const {
      title,
      description,
      requirement,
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
      requirement,
      salary: Number(salary),
      location,
      experienceLevel: experience,
      position,
      company: companyId,
      created_by: userId,
    });
  } catch (error) {
    console.log(error);
  }
};
