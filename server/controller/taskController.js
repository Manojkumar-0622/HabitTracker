import DailyTask from "../models/DailyTask.js";

export const testController = (req,res) =>{
    res.send("Kingmaker")
}

export const saveTasks = async(req,res)=>{
    const { title , color , description , startTime, endTime} = req.body;

    if (!title || !color || !description || !startTime || !endTime) {
      return res.status(400).json({
        success: false,
        message: "Please fill all the fields",
      });
    }

    try {
        const newTask = new DailyTask({
            title,
            color,
            description,
            startTime,
            endTime  
        })

        await newTask.save();

        return res.status(500).json(
            {message : "Data added successfully"},
            {success : true})

    } catch (error) {
        return res.status(400).json(
            {message : error},
            {screen : false}
        )
    }
}

export const getAllData = async(req,res) =>{
    const allTasks = DailyTask.find();
    res.
}