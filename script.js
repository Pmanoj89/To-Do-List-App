const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

function addTask(){

const taskText = taskInput.value;

if(taskText === ""){
alert("Please enter a task");
return;
}

const li = document.createElement("li");
li.textContent = taskText;

const deleteBtn = document.createElement("button");
deleteBtn.textContent = "Delete";
deleteBtn.classList.add("delete-btn");

deleteBtn.onclick = function(){
li.remove();
};

li.appendChild(deleteBtn);

taskList.appendChild(li);

taskInput.value = "";
}