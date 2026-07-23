let todos=[];
const taskInput=document.getElementById("taskInput");
const addBtn=document.getElementById("addBtn");
const todoList=document.getElementById("todoList");

loadTodos();

addBtn.addEventListener("click",addTodo);

function addTodo(){
let task=taskInput.value.trim();
if(task===""){
alert("Enter a Task");
return;
}

todos.push({
text:task,
completed:false
});

saveTodos();
renderTodo();
taskInput.value="";
}

function renderTodo(){
todoList.innerHTML="";
todos.forEach(function(todo,index){
createTodoItem(todo,index);
});

}


function createTodoItem(todo,index){
let li=document.createElement("li");
let left=document.createElement("div");
left.className="left";
let checkbox=document.createElement("input");
checkbox.type="checkbox";
checkbox.checked=todo.completed;
checkbox.addEventListener("change",function(){
todos[index].completed=checkbox.checked;
saveTodos();
renderTodo();
});


let span=document.createElement("span");

span.innerText=todo.text;

if(todo.completed){
span.classList.add("completed");
}


left.appendChild(checkbox);

left.appendChild(span);


let buttons=document.createElement("div");
buttons.className="action-buttons";

let editBtn=document.createElement("button");
editBtn.innerText="Edit";
editBtn.className="edit";

editBtn.addEventListener("click",function(){
editTodo(index);
});


let deleteBtn=document.createElement("button");

deleteBtn.innerText="Delete";
deleteBtn.className="delete";


deleteBtn.addEventListener("click",function(){
deleteTodo(index);
});


buttons.appendChild(editBtn);

buttons.appendChild(deleteBtn);
li.appendChild(left);
li.appendChild(buttons);
todoList.appendChild(li);
}


function deleteTodo(index){

todos.splice(index,1);

saveTodos();

renderTodo();

}


function editTodo(index){

let updatedTask=prompt(

"Edit Task",

todos[index].text

);

if(updatedTask===null){

return;

}

updatedTask=updatedTask.trim();

if(updatedTask===""){
alert("Task Cannot Be Empty");
return;
}

todos[index].text=updatedTask;
saveTodos();
renderTodo();
}


function saveTodos(){
localStorage.setItem(
"todos",
JSON.stringify(todos)
);
}

function loadTodos(){
let stored=localStorage.getItem("todos");
if(stored){
todos=JSON.parse(stored);
}
renderTodo();
}