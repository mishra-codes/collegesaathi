const api = "http://localhost:5000/students";

function loadStudents(){
    fetch(api)
    .then(res => res.json())
    .then(data => {
        let table = "";
        data.forEach(s => {
            table += `
            <tr>
                <td>${s.name}</td>
                <td>${s.className}</td>
                <td>${s.rollNo}</td>
                <td>${s.phoneNumber}</td>
                <td>${s.email}</td>
                <td>${s.status}</td>
                <td>
                    <button class="btn btn-warning btn-sm"
                        onclick='editStudent(${s.id},
                        "${s.name}",
                        "${s.className}",
                        "${s.rollNo}",
                        "${s.phoneNumber}",
                        "${s.email}",
                        "${s.status}")'>Edit</button>

                    <button class="btn btn-danger btn-sm"
                        onclick="deleteStudent(${s.id})">Delete</button>
                </td>
            </tr>`;
        });

        let tableBody = document.getElementById("studentTable");
        if(tableBody){
            tableBody.innerHTML = table;
        }
    });
}

function editStudent(id,name,className,rollNo,phone,email,status){
    localStorage.setItem("id",id);
    localStorage.setItem("name",name);
    localStorage.setItem("className",className);
    localStorage.setItem("rollNo",rollNo);
    localStorage.setItem("phoneNumber",phone);
    localStorage.setItem("email",email);
    localStorage.setItem("status",status);
    window.location.href="edit.html";
}

function deleteStudent(id){
    fetch(api+"/"+id,{
        method:"DELETE"
    })
    .then(()=>loadStudents());
}

function saveStudent(){

    let name = document.getElementById("name").value;
    let className = document.getElementById("className").value;
    let rollNo = document.getElementById("rollNo").value;
    let phoneNumber = document.getElementById("phoneNumber").value;
    let email = document.getElementById("email").value;
    let status = document.getElementById("status").value;

    if(!name || !className || !rollNo || !phoneNumber || !email || !status){
        alert("All fields are required!");
        return;
    }

    let data = {name,className,rollNo,phoneNumber,email,status};

    fetch(api,{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify(data)
    })
    .then(res=>res.json())
    .then(data=>{
        if(data.error){
            alert(data.error);
        } else {
            alert("Student Added Successfully");
            localStorage.clear();
            window.location.href="index.html";
        }
    });
}

function updateStudent(){

    let id = localStorage.getItem("id");

    let data = {
        name: document.getElementById("name").value,
        className: document.getElementById("className").value,
        rollNo: document.getElementById("rollNo").value,
        phoneNumber: document.getElementById("phoneNumber").value,
        email: document.getElementById("email").value,
        status: document.getElementById("status").value
    };

    fetch(api+"/"+id,{
        method:"PUT",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify(data)
    })
    .then(res=>res.json())
    .then(data=>{
        if(data.error){
            alert(data.error);
        } else {
            alert("Student Updated Successfully");
            localStorage.clear();
            window.location.href="index.html";
        }
    });
}

document.addEventListener("DOMContentLoaded", function(){

    if(document.getElementById("studentTable")){
        loadStudents();
    }

    if(window.location.pathname.includes("edit.html")){
        document.getElementById("name").value = localStorage.getItem("name");
        document.getElementById("className").value = localStorage.getItem("className");
        document.getElementById("rollNo").value = localStorage.getItem("rollNo");
        document.getElementById("phoneNumber").value = localStorage.getItem("phoneNumber");
        document.getElementById("email").value = localStorage.getItem("email");
        document.getElementById("status").value = localStorage.getItem("status");
    }

    let searchInput = document.getElementById("search");

    if(searchInput){
        searchInput.addEventListener("keyup", function(){

            let value = this.value.toLowerCase();

            fetch(api)
            .then(res => res.json())
            .then(data => {

                let filtered = data.filter(s =>
                    s.name.toLowerCase().includes(value)
                );

                let table = "";

                filtered.forEach(s => {
                    table += `
                    <tr>
                        <td>${s.name}</td>
                        <td>${s.className}</td>
                        <td>${s.rollNo}</td>
                        <td>${s.phoneNumber}</td>
                        <td>${s.email}</td>
                        <td>${s.status}</td>
                        <td>
                            <button class="btn btn-warning btn-sm"
                                onclick='editStudent(${s.id},
                                "${s.name}",
                                "${s.className}",
                                "${s.rollNo}",
                                "${s.phoneNumber}",
                                "${s.email}",
                                "${s.status}")'>Edit</button>

                            <button class="btn btn-danger btn-sm"
                                onclick="deleteStudent(${s.id})">Delete</button>
                        </td>
                    </tr>`;
                });

                document.getElementById("studentTable").innerHTML = table;
            });
        });
    }
});