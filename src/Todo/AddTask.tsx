import { useState,useRef } from "react";
import { BsCaretDown ,BsCaretDownFill } from "react-icons/bs";
import { nanoid } from 'nanoid';

export default function AddTask({taskAdded}){
    const [isOpen,setIsOpen]= useState(false);
    const arrowIconState = isOpen ? <BsCaretDown /> : <BsCaretDownFill />;
    const isRotate = !isOpen ? "icon-rotate" : "";

    const inputTitle = useRef<HTMLInputElement>(null);
    const dateInput = useRef<HTMLInputElement>(null);
    const selectInput = useRef<HTMLSelectElement>(null);
    const textArea = useRef<HTMLTextAreaElement>(null);
    
        function handleAddedTasks(tasks:object):void{
        taskAdded(tasks)
    }
    function handleShowTodoFields(){
        setIsOpen(!isOpen);
    }  
    function handleSubmit(e){
        e.preventDefault();
        if(!inputTitle.current!.value|| !dateInput.current!.value || !selectInput.current!.value || !textArea.current!.value) {
            alert("you frogot something ")
        }else {
            handleAddedTasks({
                [inputTitle.current!.name]:inputTitle.current!.value,
                [dateInput.current!.name]:dateInput.current!.value,
                [selectInput.current!.name]:selectInput.current!.value,
                [textArea.current!.name]:textArea.current!.value,
                id:nanoid(),
                done:false
            })
            inputTitle.current!.value= "";
            dateInput.current!.value= new Date().toISOString().split('T')[0];
            selectInput.current!.value= "";
            textArea.current!.value= "";
        }

    }    
  
    return ( 
        <>
            
            <div onClick={handleShowTodoFields} className="d-flex justify-content-between align-items-center"> 
                 <h6>Add a task :</h6>          
                 <div style={{cursor:"pointer", transition: "transform 0.3s ease"}} className={isRotate}>
                    {arrowIconState}
                 </div>
            </div>
            {/* Form */}
            <form onSubmit={handleSubmit} className={!isOpen ? "formFields showFormFields" : "formFields"}>       
                <div className="row mb-3">
                    <label className="col-sm-2 col-form-label" htmlFor="title">Title:</label>
                    <div className="col-sm-10">
                        <input className="form-control" type="text" id="title" name="title" ref={inputTitle} />
                    </div>
                </div>
                
                <div className="row mb-3">
                    <label className="col-sm-2 col-form-label"  htmlFor="deadline">Deadline:</label>
                    <div className="col-sm-10">
                        <input className="form-control" defaultValue={new Date().toISOString().split('T')[0]} type="date" id="deadline" name="deadline" ref={dateInput} />  
                    </div>
                </div>              
              <div className="row mb-3">
                <label  className="col-sm-2 col-form-label"  htmlFor="priority">Priority:</label>
                <div className="col-sm-10">
                    <select className="form-select" id="priority" name="priority" ref={selectInput} >
                        <option value="">Select priority</option>
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                    </select>
                </div>
              </div>
          

              <div className="row mb-3">
                <label  className="col-sm-2 col-form-label"  htmlFor="comments">Comments:</label>
                <div className="col-sm-10">
                     <textarea className="form-control" id="comments" name="comments" rows="4" cols="50" ref={textArea} ></textarea>
                </div>
              </div>     
             <div className="d-flex justify-content-end">
                <button className="btn btn-primary w-auto" type="submit">Add a task</button>
             </div>
            </form>
        </>
    )
}