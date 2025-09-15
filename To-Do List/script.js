const input = document.getElementById("task-input");
const submit = document.getElementById("add-btn");
const list = document.getElementById("task-list");
const alert_msg = document.getElementById("alert_msg");
let tasks = []

const storedData = localStorage.getItem("tasks");
if(storedData){
    tasks = JSON.parse(storedData);
    tasks.forEach(showList);
}

function addItem(){
    alert_msg.textContent = "";
    if (input.value.trim()!== ""){
        const task = {
            name: input.value,
            complete: false
        }
        tasks.push(task);
        storingTask();
        showList(task);
        input.value= "";
    }
    else
    {
        alert_msg.textContent = "Enter a valid value!";
    }
}

function storingTask(){
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function showList(singletask){
    const listItem = document.createElement('li');
    const checkBox = document.createElement('input')
    const deletebtn = document.createElement('button');
    const span = document.createElement('span');
    
    checkBox.type = "checkbox";
    checkBox.checked = singletask.complete;
    deletebtn.textContent = "Delete";
    span.textContent = singletask.name;;
    
    listItem.style.display = "flex";
    listItem.style.justifyContent = "space-between";
    listItem.style.alignItems = "center";
    deletebtn.style.cssText = "color: white; background-color: red; padding: 4px; border-radius: 3px; border: none;";

    checkBox.addEventListener("change", () => {
        singletask.complete = checkBox.checked;
        span.style.textDecoration = checkBox.checked ? "line-through" : "none";
        storingTask();
    })

    deletebtn.addEventListener("click", ()=>{
        listItem.remove();
        tasks = tasks.filter(t => t != singletask);
        storingTask();
    })

    span.style.textDecoration = singletask.complete ? "line-through" : "none";

    listItem.appendChild(checkBox);
    listItem.appendChild(span);
    listItem.appendChild(deletebtn);
    list.appendChild(listItem);
}


submit.addEventListener("click", addItem)