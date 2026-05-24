let currentUser = localStorage.getItem("currentUser");

if(
  window.location.pathname.includes("index.html")
  || window.location.pathname === "/"
){

  if(!currentUser){
    window.location.href = "login.html";
  }

}

function register(){

  const username =
    document.getElementById("registerUsername").value;

  const password =
    document.getElementById("registerPassword").value;

  if(username === "" || password === ""){
    alert("Please fill all fields");
    return;
  }

  let users =
    JSON.parse(localStorage.getItem("users")) || [];

  const existingUser =
    users.find(user => user.username === username);

  if(existingUser){
    alert("User already exists");
    return;
  }

  users.push({
    username,
    password
  });

  localStorage.setItem(
    "users",
    JSON.stringify(users)
  );

  alert("Registration successful");

  window.location.href = "login.html";
}

function login(){

  const username =
    document.getElementById("loginUsername").value;

  const password =
    document.getElementById("loginPassword").value;

  let users =
    JSON.parse(localStorage.getItem("users")) || [];

  const validUser =
    users.find(
      user =>
      user.username === username
      &&
      user.password === password
    );

  if(!validUser){
    alert("Invalid credentials");
    return;
  }

  localStorage.setItem(
    "currentUser",
    username
  );

  window.location.href = "index.html";
}

function logout(){

  localStorage.removeItem("currentUser");

  window.location.href = "login.html";
}

/* TASKS */

let tasks =
  JSON.parse(localStorage.getItem(currentUser + "_tasks"))
  || [];

function saveTasks(){

  localStorage.setItem(
    currentUser + "_tasks",
    JSON.stringify(tasks)
  );
}

function renderTasks(){

  const taskList =
    document.getElementById("taskList");

  if(!taskList) return;

  taskList.innerHTML = "";

  tasks.forEach((task,index)=>{

    const li =
      document.createElement("li");

    li.className = "task";

    if(task.completed){
      li.classList.add("completed");
    }

    li.innerHTML = `

      <span>${task.text}</span>

      <div class="task-buttons">

        <button onclick="toggleTask(${index})">
          ✔
        </button>

        <button onclick="deleteTask(${index})">
          ✖
        </button>

      </div>

    `;

    taskList.appendChild(li);

  });

}

function addTask(){

  const input =
    document.getElementById("taskInput");

  if(input.value.trim() === ""){
    return;
  }

  tasks.push({
    text:input.value,
    completed:false
  });

  saveTasks();

  renderTasks();

  input.value = "";
}

function toggleTask(index){

  tasks[index].completed =
    !tasks[index].completed;

  saveTasks();

  renderTasks();
}

function deleteTask(index){

  tasks.splice(index,1);

  saveTasks();

  renderTasks();
}

renderTasks();