function addStudent() {
    let name = document.getElementById("name").value;
    let roll = document.getElementById("roll").value;

    if (name.trim() === "" || roll.trim() === "") {
        alert("Please enter all details");
        return;
    }

    let li = document.createElement("li");

    li.textContent = "Name: " + name + " | Roll No: " + roll;

    document.getElementById("studentList").appendChild(li);

    document.getElementById("name").value = "";
    document.getElementById("roll").value = "";
}