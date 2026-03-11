let input = document.querySelector("#todoInput");
let addBtn = document.querySelector("#addBtn");
let list = document.querySelector("#todoList");

addBtn.addEventListener("click",function(){
    let task = input.value;

    if(task===""){
        alert("please enter a task");
        return;
    }
    let li = document.createElement("li");
    li.innerText = task;

     //DELETE BUTTON
    let deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";

    deleteBtn.addEventListener("click",function(){
        li.remove();
    })


    //EDIT BUTTON
    let editBtn= document.createElement("button");
    editBtn.innerText = "Edit";

    editBtn.addEventListener("click",function(){
        let updatedTask = prompt("Edit your Task: ", li.firstChild.textContent);

        if(updatedTask !== null){
            li.firstChild.textContent = updatedTask;
        }
    })
    li.appendChild(editBtn);
    li.appendChild(deleteBtn);

    list.appendChild(li);

    input.value = "";

})