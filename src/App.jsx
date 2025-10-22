import { useState,useEffect } from 'react'
import './App.css'
import Title from './Todo/Title';
import AddTask from './Todo/AddTask';
import Tasks from './Todo/Tasks'; 
import {storeElement ,getElementStored} from './utility/storage'
import CompletedTasks from './Todo/CompletedTasks';
import Loading from './Todo/Loading';

function App(){
  let storageSavedTasks = JSON.parse(getElementStored('tasksStored'));
  let [tasksTodo,setTasksTodo] = useState(storageSavedTasks || []);
  let [mapThroughTasks,setMapThroughTasks] = useState([]);
  let [isloading,setIsLoading]= useState(false);

  function taskAdded(tasks){
    if(tasks){
      setTasksTodo((prevState => [...prevState,tasks]))
    }
  }
  function handleCompletedTask(Id,isdone){
    let _completedTasks = tasksTodo.map((item) => {
       if(item.id === Id) {
         return  {...item,done:isdone}
       }
       return item;
    })
    setTasksTodo(_completedTasks);
  }

  function handleRemoveAll(){
    let filteredTaskTodo= tasksTodo.filter(item => !item.done);
    setIsLoading(true);
    setTimeout(()=>{
      setTasksTodo((filteredTaskTodo));   
      setIsLoading(false);
    },2000)
 
  }

  useEffect(()=>{
    let _mapThroughTasks = tasksTodo.map(item => <Tasks key={item.id} task={item} _handleCompletedTask={handleCompletedTask}/>)
    setMapThroughTasks(_mapThroughTasks);
    storeElement("tasksStored",tasksTodo);  
  },[tasksTodo]);


  return (
   ( 
    <>
      <Loading loadingState={isloading}/>
      
      <div>
        <Title/>
        <AddTask taskAdded={taskAdded}/>
        {mapThroughTasks.length > 0  && mapThroughTasks}
        <div>
          <h6>Completed Tasks</h6>
          {[...tasksTodo]
            .filter(item => item.done) 
            .map(item => (
              <CompletedTasks key={item.id} task={item} />
            ))
          }   
          <button onClick={handleRemoveAll} className='btn btn-danger'>Remove all </button>     
        </div>
      </div>
    </>

    )
  )
}
export default App;