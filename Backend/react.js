 import React, {useState} from 'react';
 import '.taskCard.css';

 const initialTask;
{ 
    title
id : 101, 
  title: "Complete Assessment", 
           
details: {  priority: "High", isCompleted: false } 
};
{ 
id: 103, 
title: "Complete projects", 
details: { priority: "High", isCompleted : true}
};


 const Taskcard = () => {
    const [task,setTask] = usestate(initialTask);

    const {title} =task;
    const {priority} = task.details;

    const titlechange= (event) => {
        const newtitle= event.target.value;

        setTask(previoustask=> ({
            ...previoustask,title=new title,
        }));

    };

     constcardstyle = {
        border: '20 px solid',
        margin:'20px',
        padding:'20px',
        width:'400px',
        text:'center',
        backgroundcolor:'purple',
     };
     return (
        <div style>
            {cardstyle}
            <h2>task:{title}

            </h2>
           </div>
     )
      
      