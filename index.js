
const taskForm = document.getElementById("task-form");
const confirmCloseDialog = document.getElementById("dialog-form");
const openFormBtn = document.getElementById("open-form-btn");
const keepFormBtn = document.getElementById("keep-form-btn");
const addOrUpdateTaskBtn = document.getElementById("add-or-update-task-btn");
const cancelBtn = document.getElementById("cancel-btn");
const discardBtn = document.getElementById("discard-form-btn");
const tasksContainer = document.getElementById("tasks-container");
const titleInput = document.getElementById("title-input");
const dateInput = document.getElementById("date-input");
const descriptionInput = document.getElementById("description-input");
const textContainer = document.getElementById("text-container");
const submitBtn = document.getElementById("submit-btn");


openFormBtn.addEventListener("click",()=>{
  taskForm.classList.remove("hidden")
});

cancelBtn.addEventListener("click",(e)=>{
  confirmCloseDialog.showModal();
  e.preventDefault()
});

keepFormBtn.addEventListener("click",()=>{
  confirmCloseDialog.close()
});

discardBtn.addEventListener("click",()=>{
  confirmCloseDialog.close();
  taskForm.classList.add("hidden")
});

const taskData = JSON.parse(localStorage.getItem("data"))|| [];
let currentTask = {};


const upDateTaskContainer = ()=>{
  tasksContainer.innerHTML=""

  taskData.forEach(({id,title,date,description})=>{
    tasksContainer.innerHTML+=`
    <div id="${id}">
    
     <p>${title}</p>
      <p>${date}</p>
      <p>${description}</p>
      <button onclick="editTask(this)" type="button">Edit</button>
      <button onclick="deleteTask(this)" type="button">Delete</button>
    </div>
    `
  })
}

const reset = ()=>{
 titleInput.value = "",
 dateInput.value="",
 descriptionInput.value="",
 taskForm.classList.add("hidden");
 currentTask={}
}



const addOrUpdateTask = ()=>{
  const arrDataIndex = taskData.findIndex((item)=>item.id===currentTask.id)


let  taskObj = {
  id: currentTask.id || Date.now(),
  title: titleInput.value,
  date:dateInput.value,
  description:descriptionInput.value
}

if(arrDataIndex===-1){
  taskData.unshift(taskObj)
} else {taskData[arrDataIndex]=taskObj}




upDateTaskContainer();
reset()
localStorage.setItem("data",JSON.stringify(taskData))

}


const deleteTask = (buttonEl)=>{
const arrDataIndex = taskData.findIndex((item)=>item.id===Number(buttonEl.parentElement.id));
buttonEl.parentElement.remove();
taskData.splice(arrDataIndex,1);
localStorage.setItem("data",JSON.stringify(taskData))
} 


const editTask = (buttonEl) =>{
 const arrDataIndex = taskData.findIndex((item)=>item.id===Number(buttonEl.parentElement.id));

 currentTask=taskData[arrDataIndex];
titleInput.value=currentTask.title;
dateInput.value=currentTask.date;
descriptionInput.value=currentTask.description;

taskForm.classList.remove("hidden");
}

taskForm.addEventListener("submit",(e)=>{
  e.preventDefault();
  addOrUpdateTask();
})

upDateTaskContainer();
    
