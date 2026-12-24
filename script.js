function addStudent() {

    let name = document.getElementById("studentName").value;
    let roll = document.getElementById("studentRoll").value;

    if (name === "" || roll === "") {
        alert("Please enter all details");
        return;
    }

    let li = document.createElement("li");

    li.textContent = "Name: " + name + " | Roll No: " + roll;

    document.getElementById("studentList").appendChild(li);

    document.getElementById("studentName").value = "";
    document.getElementById("studentRoll").value = "";
}
