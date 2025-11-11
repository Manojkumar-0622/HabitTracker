import React, { useEffect, useRef, useState } from 'react'
import { MdEdit } from "react-icons/md";
import { FiMaximize2 } from "react-icons/fi";
import { MdDelete } from "react-icons/md";
import customParseFormat from "dayjs/plugin/customParseFormat";
import dayjs from "dayjs";
import InputForm from './InputForm';

dayjs.extend(customParseFormat);
 
const Task = ({ userData,setUserData,id,task,color, description, startTime, endTime }) => {

  const [hour, minute, period] = startTime.split(":");
  let startHour = parseInt(hour);
  let startMin = parseInt(minute);
  const ampm = period.toUpperCase();

  

  const [editTask,setEditTask] = useState({
      id,
      color,
      task,
      description,
      startTime,
      endTime
  });

  console.log(startTime);


  if (ampm === "PM" && startHour !== 12) startHour += 12;
  if (ampm === "AM" && startHour === 12) startHour = 0;

  const [viewBreak , setViewBreak] = useState(10);
  const [countdown, setCountDown] = useState("");
  const [startTask, setStartTask] = useState(false);
  const [maximize, setMaximize] = useState(false);
  const [editMode, setEditMode] = useState(false);

  const checkIntervalRef = useRef(null);
  const countDownRef = useRef(null);
  const breakTimerRef = useRef(null);
  const countdownRef = useRef("");

  useEffect(() => {
    countdownRef.current = countdown;
  }, [countdown]);

  useEffect(() => {
    const start = dayjs(startTime, "hh:mm:A");
    const end = dayjs(endTime, "hh:mm:A");

    let duration = end.diff(start, "minute");

    console.log(duration);

    if(duration < 0) duration+=24*60;


    const now = new Date();
    const startData = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate(),
      startHour,
      startMin,
      0
    );


    // 🧩 1️⃣ Move startCountDown ABOVE breakTimerRef
    const startCountDown = (durationInSeconds) => {
      let remaining = durationInSeconds;
      

      const isExcist = localStorage.getItem('remaining');
      if(isExcist){
          remaining = ""
      }else{
        localStorage.setItem('remaining',remaining);
      }

      countDownRef.current = setInterval(() => {
        let liveTime = localStorage.getItem('remaining');
        const hours = Math.floor(liveTime / 3600);
        const minutes = Math.floor((liveTime % 3600) / 60);
        const seconds = liveTime % 60;

        setCountDown(
          `${hours.toString().padStart(2, "0")}:${minutes
            .toString()
            .padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`
        );

        if (liveTime <= 0) {
          clearInterval(countDownRef.current);
          localStorage.removeItem('remaining');
          return;
        }
        liveTime--;
        localStorage.setItem('remaining',liveTime);
      }, 1000);
    };


    {/* ⏳ Break Time Countdown Logic */}
    breakTimerRef.current = () => {
      let duration = 1 * 60;
      const interval = setInterval(() => {
        const minute = Math.floor((duration % 3600) / 60);
        const seconds = Math.floor(duration % 60);

        setViewBreak(
          `${minute.toString().padStart(2, "0")} : ${seconds
            .toString()
            .padStart(2, "0")}`
        );

        if (duration <= 0) {
          clearInterval(interval);

          // 🧩 2️⃣ Use latest countdown value from ref
          const latest = countdownRef.current;
          if (latest) {
            const [hour, min, sec] = latest.split(":").map(Number);
            let totalSeconds = hour * 3600 + min * 60 + sec;
            totalSeconds -= 600;
            startCountDown(totalSeconds);
            setViewBreak(10);
          }
          return;
        }
        duration--;
      }, 1000);
    };

    checkIntervalRef.current = setInterval(() => {
      const current = new Date();
      if (current >= startData) {
        setStartTask(true);
        clearInterval(checkIntervalRef.current);
        startCountDown(duration * 60);
      } else {
        setStartTask(false);
      }
    }, 1000);

    return () => {
      clearInterval(checkIntervalRef.current);
      clearInterval(countDownRef.current);
    };
  }, []);

  const breakTime = () => {
    clearInterval(countDownRef.current);
    breakTimerRef.current();
  };



  const removeTask =()=>{
    const newTaskList = userData.filter(item => item.id != id);
    setUserData(newTaskList);
  }

    return (
      <div className='sm:w-62 bg-gray-500 mt-13 shadow-[0_0_15px_rgba(0,0,0,0.7)]  sm:mt-5 p-2 rounded'>
        {/* Menu icons for task bar */}
        <div className='flex justify-end items-center gap-1.5 mr-1.5 mt-1.5'>
          <FiMaximize2  onClick={()=>setMaximize(true)}
                        className='size-7 sm:size-4 border p-0.5 rounded-full text-white bg-gray-500 cursor-pointer active:bg-gray-600' />
          <MdEdit   onClick={()=> setEditMode(true)}
                    className=' size-7 sm:size-4 border p-0.5 rounded-full text-white bg-amber-500 cursor-pointer active:bg-amber-600'/>


          <MdDelete onClick={()=>removeTask()} 
                    className='size-7 sm:size-4 border p-0.5 rounded-full text-white bg-red-500 cursor-pointer active:bg-red-600 '/>
        </div>

        <InputForm 
                   editTask={editTask}
                   editMode={editMode}
                   setEditMode={setEditMode}
                   setUserData={setUserData}
                   maximize={maximize}
                   setMaximize={setMaximize}
                   task={task}
                   des={description} />

        {/* Task Title */}
        <div className={`p-1 flex justify-center items-center mt-3 sm:mt-2 h-[150px] sm:h-[100px] border-2 ${color} text-white rounded-[7px] text-center text-2xl font-semibold`}>{task}</div>

        {/* Task description */}
        <div className='p-1 bg-gray-150 m-auto bg-white border-gray-400 shadow-[0_0_15px_rgba(0,0,0,0.3)] mt-4 sm:mt-2 h-[75px] sm:h-12 rounded-[6px] text-[20px] sm:text-[13px] text-center overflow-hidden'>{description}</div>

        {/* Staring Ending countown */}
        <div className={`flex mt-3 gap-2 transition-all duration-200 justify-center items-center m-1 ${startTask ? '' : 'hidden'}`}>
        <div className="countdown bg-white rounded w-[65%] py-1.5 font-orbitron font-semibold text-[28px] tracking-wider text-center border">
          {countdown}
        </div>
            <div  onClick={()=>breakTime()}
                  className='flex-[1] bg-white py-3 text-[20px] font-bold rounded border text-center cursor-pointer'>
                  {viewBreak}
            </div>
        </div>

        {/* Start to End Time*/}
        <div className={`flex gap-2 mt-3 mb-3 ${startTask ? 'hidden' : ''}`}>
          <div className='border-gray-400 rounded-[7px] py-1.5 px-3.5 border-2   text-[13px]'> {startTime}</div>
          <div className='border-gray-400 rounded-[7px] py-1.5 px-3.5 border-2   text-[13px]'> {endTime}</div>
          <div className='border-gray-400 rounded-[7px] py-1.5 border-2 px-2 text-[13px]'>{20}</div>
        </div>
      </div>
    )
};
export default Task
