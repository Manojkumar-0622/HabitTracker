import express from "express";
import { testController,saveTasks } from '../controller/taskController.js'

const Route = express.Router();

Route.get('/test',testController);
Route.post('/addTask',saveTasks);

export default Route;