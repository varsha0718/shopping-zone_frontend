import React, { useState } from 'react';
import './TaskCard.css'; 
import { MongoInvalidArgumentError } from 'mongodb';
import { STATES } from 'mongoose';

const initialTask = {
  id: 101,
  title: "Complete Assessment",
  details: {
    priority: "High",
    isCompleted: false
  },
};

const TaskCard = () => {
  const [task, setTask] = useState(initialTask);

  
  const { title } = task;
  const { priority } = task.details;

 
  const handleTitleChange = (event) => {
    const newTitle = event.target.value;
   
    setTask(prevTask => ({
      ...prevTask,
      title: newTitle,
    }));
  };


  const toggleComplete = () => {
    setTask(prevTask => ({
      ...prevTask,
     
      details: {
        ...prevTask.details,
        isCompleted: !prevTask.details.isCompleted,
      },
    }));
  };

 
  const cardStyle = {
    border: '1px solid #ccc',
    padding: '20px',
    margin: '20px auto',
    maxWidth: '400px',
    text: 'center',
    backgroundColor: task.details.isCompleted ? 'purple' : 'yellow',
  };

  return (
   
    <div style={cardStyle}>
      {}
      <h2>Task: {title}</h2>

      {}
      {priority === "High" && (
        <span> style =change "URGENT!</span>
      )}

      {}
      <div>
        <label>
          Update Title:
          <input
            type="text"
            value={title}
            onChange={handleTitleChange}
            style={{ marginLeft: '10px', padding: '5px' }}
          />
        </label>
      </div>
      
      <button
        onClick={toggleComplete}
        style={{ marginTop: '15px', padding: '10px', cursor: 'pointer' }}
      >
        Mark as {task.details.isCompleted ? "Incomplete" : "Done"}
      </button>
    </div>
  );
};

export default TaskCard;




 
 //const pros=delte
 prod=const cors(srver/hs\)

 const GET (id name : "v"
  const PUSH ("name: kkkk"

    const cros get in the car if the MongoInvalidArgumentErrorin southindia of the demonstic of the hole country of the functionof the yesr may go but our creating enjouyfuk of the entertainmentof the goea into the of the dunction of the 

    in tamil language is speaking in only tamilnadu STATE
    kannadam kanguage is speaking in only karnataka STATE
    Telugu language is speaking in andhra pradesh STATE
    malayalam language is speaking in only state of kerala
    Hindi language is speaking in only state of Delhi
    marathi language is speaking in only state of the maharashtra
    punjabi language is speaking in only state of the punjab
    rajasthani language is speaking in Rajasathan STATE
    gumwani language is speaking in only state of the kolkata












    I AM VERY PLEAURE TO SPEAKING MY INTRODUCTION OF THE COUNTRY OF THE INDIA 



    YEAH! IM COMING FROM southindia
    IM BORN IN ST.GEROGE FORTa,CHENNAI,TAMILNADU STATE OF INDIA
    WHICH IS LOCATED IN southindiaIN SOUTHINDIA THEY ARE HAVING 4 STATES
    TAMILNADU,KERALA,KARNATAKA,AMDHRA PRADHESH
    
  
  )

 )