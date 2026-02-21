// ================= LOAD EMPLOYEES =================
async function loadEmployees() {
    try {
        const res = await fetch('/employees');
        const data = await res.json();

        const select = document.getElementById('employeeSelect');
        select.innerHTML = '';

        if (data.length === 0) {
            select.innerHTML = '<option>No Employees</option>';
            return;
        }

        data.forEach(emp => {
            const option = document.createElement('option');
            option.value = emp.id;
            option.textContent = emp.name;
            select.appendChild(option);
        });

    } catch (error) {
        console.error('Error loading employees:', error);
    }
}


// ================= LOAD ATTENDANCE =================
async function loadAttendance() {
    try {
        const dateInput = document.getElementById('date');
        const selectedDate = dateInput.value || new Date().toISOString().split('T')[0];

        const res = await fetch(`/attendance?date=${selectedDate}`);
        const data = await res.json();

        const tbody = document.getElementById('records');
        tbody.innerHTML = '';

        if (data.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="5" style="text-align:center;">No records</td>
                </tr>`;
            return;
        }

        data.forEach((record, index) => {
            const row = document.createElement('tr');

            row.innerHTML = `
                <td>${index + 1}</td>
                <td>${record.name}</td>
                <td class="${record.status === 'Present' ? 'green' : 'red'}">
                    ${record.status}
                </td>
                <td>${record.attendance_date}</td>
                <td>
                    <button onclick="deleteRecord(${record.id})">Delete</button>
                </td>
            `;

            tbody.appendChild(row);
        });

    } catch (error) {
        console.error('Error loading attendance:', error);
    }
}


// ================= ADD EMPLOYEE =================
async function addEmployee() {
    try {
        const nameVal = document.getElementById('name').value.trim();
        const emailVal = document.getElementById('email').value.trim();

        if (!nameVal || !emailVal) {
            alert("Name and Email required");
            return;
        }

        const res = await fetch('/employees', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                name: nameVal,
                email: emailVal
            })
        });

        const data = await res.json();

        if (!res.ok) {
            alert(data.error || "Error adding employee");
            return;
        }

        document.getElementById('name').value = '';
        document.getElementById('email').value = '';

        loadEmployees();

    } catch (error) {
        console.error('Error adding employee:', error);
    }
}


// ================= MARK ATTENDANCE =================
async function markAttendance() {
    try {
        const employeeId = document.getElementById('employeeSelect').value;
        const statusVal = document.getElementById('status').value;
        const dateVal = document.getElementById('date').value;

        if (!employeeId) {
            alert("Select employee");
            return;
        }

        if (!dateVal) {
            alert("Select date");
            return;
        }

        const res = await fetch('/attendance', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                employee_id: employeeId,
                status: statusVal,
                attendance_date: dateVal
            })
        });

        const data = await res.json();

        if (!res.ok) {
            alert(data.error || "Error marking attendance");
            return;
        }

        loadAttendance();

    } catch (error) {
        console.error('Error marking attendance:', error);
    }
}


// ================= DELETE RECORD =================
async function deleteRecord(id) {
    if (!confirm("Delete this record?")) return;

    try {
        const res = await fetch(`/attendance/${id}`, {
            method: 'DELETE'
        });

        const data = await res.json();

        if (!res.ok) {
            alert(data.error || "Error deleting record");
            return;
        }

        loadAttendance();

    } catch (error) {
        console.error('Error deleting record:', error);
    }
}


// ================= INITIAL LOAD =================
document.addEventListener('DOMContentLoaded', () => {

    // Set today's date by default
    document.getElementById('date').value =
        new Date().toISOString().split('T')[0];

    loadEmployees();
    loadAttendance();

});
