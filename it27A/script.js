// DEFAULT STUDENTS
const students = [
    { name: "Arriel Cadavos", status: "Not Marked" },
    { name: "Arfrael Baldesco", status: "Not Marked" },
    { name: "Alex Figueroa", status: "Not Marked" },
    { name: "Angelina Juene Realiza", status: "Not Marked" },
    { name: "Bench Mancabong", status: "Not Marked" },
    { name: "Carl Alexander Dayrit", status: "Not Marked" },
    { name: "Chalse Saludes", status: "Not Marked" },
    { name: "Christian Onlay", status: "Not Marked" },
    { name: "Clark David Tion", status: "Not Marked" },
    { name: "Dennies Bocon", status: "Not Marked" },
    { name: "Elijah Abriol", status: "Not Marked" },
    { name: "Elizha Segura", status: "Not Marked" },
    { name: "Ellaiza Dajang", status: "Not Marked" },
    { name: "Eunace Faith Emactao", status: "Not Marked" },
    { name: "Lovely joy Dairo", status: "Not Marked" },
    { name: "Michaella Renojo", status: "Not Marked" },
    { name: "Meya Divino", status: "Not Marked" },
    { name: "Leanne Tudtud", status: "Not Marked" }
    
];

// DASHBOARD ELEMENTS
const welcomeDashboard = document.getElementById("welcomeDashboard");
const attendanceDashboard = document.getElementById("attendanceDashboard");
const studentTable = document.getElementById("studentTable");

// FUNCTION: Enter Attendance
function enterAttendance() {
    welcomeDashboard.style.display = "none";
    attendanceDashboard.style.display = "block";
    renderTable();
}

// FUNCTION: Back to Welcome
function backToWelcome() {
    attendanceDashboard.style.display = "none";
    welcomeDashboard.style.display = "block";
}

// FUNCTION: Exit System
function exitSystem() {
    alert("Thank you! Goodbye.");
    // Optionally reload page to reset attendance
    window.location.reload();
}

// RENDER STUDENT TABLE
function renderTable() {
    studentTable.innerHTML = "";
    students.forEach((student, index) => {
        const row = `
            <tr>
                <td>${student.name}</td>
                <td class="${student.status === 'Present' ? 'status-present' : student.status === 'Absent' ? 'status-absent' : ''}">
                    ${student.status}
                </td>
                <td><button class="present-btn" onclick="markPresent(${index})">Present</button></td>
                <td><button class="absent-btn" onclick="markAbsent(${index})">Absent</button></td>
            </tr>
        `;
        studentTable.innerHTML += row;
    });
}

// MARK PRESENT
function markPresent(index) {
    students[index].status = "Present";
    renderTable();
}

// MARK ABSENT
function markAbsent(index) {
    students[index].status = "Absent";
    renderTable();
}
function saveAttendance() {
    // Example: Save attendance to localStorage
    localStorage.setItem("students", JSON.stringify(students));
    alert("Attendance saved successfully!");
}
