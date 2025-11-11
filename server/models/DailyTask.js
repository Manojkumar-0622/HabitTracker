import mongoose from "mongoose";

const DailyTaskSchema = new mongoose.Schema({
    title : {type : String,require : true},
    color : {type : String,default : "bg-green-500"},
    description : {type : String, require :true},
    startTime : {type : String, require : true},
    endTime : {type : String, require : true}
})

const DailyTask = mongoose.model("DailyTask",DailyTaskSchema);

export default DailyTask;