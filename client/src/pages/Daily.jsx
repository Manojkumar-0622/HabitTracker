import React, { useState } from 'react'
import { dummyDaya } from '../assets/assets'
import { FaPlus } from "react-icons/fa6";
import Task from '../components/Task';
import InputForm from '../components/InputForm';


const Daily = () => {
  const TestingData = dummyDaya();
  const [userData,setUserData] = useState(TestingData);
  const [formVisible,setFormVisiable] = useState(false);
  
   const handleAddTask = (task) => {
    setUserData((prev) => [...prev, task]);
    setFormVisiable(false); // close popup after saving
  };

  
  return (
    <div className='w-full'>
      <div className='flex flex-row items-center sm:justify-center gap-2 text-3xl font-semibold text-gray-700'>
        <div className='text-gray-900'>Daily</div>
        <div>Task</div>
        <div className='px-3 py-2 bg-white text-black font-semibold rounded-xl shadow-[4px_4px_0px_#000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#000] active:translate-x-[4px] active:translate-y-[4px]  cursor-pointer active:shadow-none transition-all'
        >
            <FaPlus  onClick={()=>setFormVisiable(true)}
                    className='size-10'/>
        </div>
      </div>
      <div className='grid grid-cols-1 gap-[220px] sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'>
          {userData.map((item,index)=>(
             <Task
                userData={userData}
                setUserData={setUserData}
                id={item.id}
                color={item.color}
                key={index}
                task={item.title}
                description={item.description}
                startTime={item.startTime}
                endTime={item.endTime}
            />
          ))}
      </div>
      <InputForm formVisible={formVisible}
                 setFormVisiable={setFormVisiable}
                 onSave={handleAddTask}
                 setUserData={setUserData}
                 />
    </div>
  )
}

export default Daily