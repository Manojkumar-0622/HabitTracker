import React, { useEffect, useRef, useState } from 'react'
import { IoMdCloseCircle } from "react-icons/io";
import Daily from '../pages/Daily'
import TimeInput from './TimeInput';

const InputForm = (
          {formVisible,
           maximize,
           des,
           setMaximize,
           setFormVisiable,
           editMode,
           editTask,
           setEditMode,
           setUserData,
           onSave}
    ) => {

    const [titleColor,setTitleColor] = useState('bg-green-500');
    const [title,setTitle] = useState("");
    const [description,setDescription] = useState("");

    

      const [startTime, setStartTime] = React.useState({
            hours: "",
            minutes: "",
            period: "AM",
        });

      const [endTime, setEndTime] = React.useState({
            hours: "",
            minutes: "",
            period: "AM",
        });

        

      useEffect(()=>{
        if(editMode){
          console.log("Kingmaker");
          setTitle(editTask.task);
          setDescription(editTask.description);
          const [sHour,sMin,sPer] = editTask.startTime.split(':');
          const [eHour,eMin,ePer] = editTask.endTime.split(':');

          setTitleColor(editTask.color);
          setStartTime({
              hours : parseInt(sHour),
              minutes : parseInt(sMin),
              period : sPer.toUpperCase()
          });

          setEndTime({
              hours : parseInt(eHour),
              minutes : parseInt(eMin),
              period : ePer.toUpperCase()
          })
        }
      },[editMode,editTask]);

      const handleSave =()=>{
        const task = {
          id :Math.floor(Math.random()*600000),
          title,
          color : titleColor,
          description,
          startTime : `${startTime.hours}:${startTime.minutes}:${startTime.period}`,
          endTime : `${endTime.hours}:${endTime.minutes}:${endTime.period}`,
        };
        onSave(task);
      };


      const handleEdit = () => {
        console.log("Kingmaker");
        setUserData(prev =>
        prev.map(item =>
          item.id === editTask.id
            ? {
                ...item,
                title: title,
                color: titleColor,
                description: description,
                startTime: `${startTime.hours}:${startTime.minutes}:${startTime.period}`,
                endTime: `${endTime.hours}:${endTime.minutes}:${endTime.period}`,
              }
            : item
        )
      );

      };


      return (
        <div className={`w-[30%] shadow-sm absolute top-1/2 left-1/2 transform -translate-x-1/2 bg-gray-300 -translate-y-1/2 p-2 rounded-2xl px-5 ${formVisible || maximize || editMode ? 'block' : 'hidden'}`}>
                <IoMdCloseCircle
                  onClick={() => {
                    if (setFormVisiable) setFormVisiable(false);
                    if (setMaximize) setMaximize(false);
                    if(editMode) setEditMode(false);
                  }}
                  className="text-center mb-2 cursor-pointer size-5"
                />
            <input  
                    onChange={(e)=>setTitle(e.target.value)}
                    value={maximize ? task : title}
                    type="text" 
                    className={`border-4 border-gray-500 font-semibold w-full rounded p-2 text-center text-[20px] text-white ${titleColor}`} />
            <div className='flex gap-2 mt-2'>
                <div
                    onClick={()=>setTitleColor("bg-green-400")} 
                    className='w-5 h-5 rounded-full  bg-green-400 border-2 cursor-pointer border-gray-500'></div>
                <div 
                    onClick={()=>setTitleColor("bg-red-400")} 
                    className='w-5 h-5 rounded-full  bg-red-500 border-2 cursor-pointer border-gray-400'></div>
                <div
                    onClick={()=>setTitleColor("bg-yellow-400")}  
                    className='w-5 h-5 rounded-full  cursor-pointer bg-yellow-400 border-2 border-gray-500'></div>
            </div>
            <textarea name="" id="" 
                      value={maximize ? des : description}
                      onChange={(e)=>setDescription(e.target.value)}
                      className='border mt-3 w-full h-20 rounded p-1 resize-none bg-white outline-none'></textarea>
            <div className={`flex flex-col gap-4 justify-center ${maximize ? 'hidden' : 'block'}`}>
                <TimeInput label="Start Time" time={startTime} setTime={setStartTime} />
                <TimeInput label="End Time" time={endTime} setTime={setEndTime} />
            </div>
            <button onClick={()=>handleSave()}
                    className={`border w-full mt-4 py-2 rounded font-semibold text-[18px] bg-green-500 text-white cursor-pointer mb-4 ${maximize ? 'hidden' : 'block'} ${editMode ? 'hidden' : 'block'}`}>SUBMIT</button>
            <button onClick={()=>handleEdit()}
                    className={`border w-full mt-4 py-2 rounded font-semibold text-[18px] bg-green-500 text-white cursor-pointer mb-4 ${editMode ? 'block' : 'hidden'}`}>Edit Apply</button>
        </div> 
    )
}

export default InputForm
