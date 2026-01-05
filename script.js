// ====== DATABASE (LocalStorage) ======
let students = JSON.parse(localStorage.getItem("students")) || [];
let attendance = JSON.parse(localStorage.getItem("attendance")) || [];

// ====== ADD STUDENT ======
function addStudent() {
    let name = document.getElementById("name").value;
    let roll = document.getElementById("roll").value;

    if (name === "" || roll === "") {
        alert("Please fill all fields");
        return;
    }

    let student = {
        student_id: students.length + 1,
        name: name,
        roll_no: roll
    };

    students.push(student);
    localStorage.setItem("students", JSON.stringify(students));

    alert("Student added successfully");
}

// ====== MARK ATTENDANCE ======
function markAttendance() {
    let id = document.getElementById("studentId").value;
    let status = document.getElementById("status").value;

    if (id === "") {
        alert("Enter student ID");
        return;
    }

    let record = {
        student_id: id,
        date: new Date().toLocaleDateString(),
        status: status
    };

    attendance.push(record);
    localStorage.setItem("attendance", JSON.stringify(attendance));

    alert("Attendance marked");
}

// ====== SHOW ATTENDANCE ======
function showAttendance() {
    let list = document.getElementById("records");
    list.innerHTML = "";

    attendance.forEach(a => {
        let li = document.createElement("li");
        li.innerText =
            "Student ID: " + a.student_id +
            " | Date: " + a.date +
            " | Status: " + a.status;

        list.appendChild(li);
    });
}
// Load data when page opens
window.onload = showAttendance;
