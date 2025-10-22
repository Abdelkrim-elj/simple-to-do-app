export default function CompletedTasks({task}){
    // {task
    let {title,deadline,priority,id} = task;
  
        return (
        <div className={"p-3 mt-3 mb-3 todo-task border mb-3 d-flex justify-content-between align-items-center"}>
            {title}
        </div>)
 
}
