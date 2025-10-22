import { useState ,useEffect} from "react"


export default function Tasks({task,_handleCompletedTask}){
    let [isDone,setIsDone]= useState(false);
    let {title,deadline,priority,id} = task;
    function sendIsDone(){
         _handleCompletedTask(id,isDone);
    }

    useEffect(()=>{
       sendIsDone();
    },[isDone]);
        return (
        <div style={isDone ? {backgroundColor:"#ffb09c",  textDecoration: "line-through"} : {}} className={"p-3 mt-3 mb-3 todo-task border mb-3 d-flex justify-content-between align-items-center"}>
            <div className="d-flex align-items-center gap-3">
                <input type="checkbox" onClick={()=> setIsDone(!isDone)}/>
                <p className="m-0">{title}</p>
            </div>
            <div>
                <span className="clock-icon"></span>
                <p className="m-0">{deadline}</p>
            </div>
            <div className="d-flex align-items-center gap-3">
                <span>modifier</span>
                {/* this will be a component */}
                <span className="level-icon">{priority}</span>
            </div>
        </div>)
 
}