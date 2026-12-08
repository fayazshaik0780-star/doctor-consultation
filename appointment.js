
// Get logged-in role
const userRole = sessionStorage.getItem("userRole");

// Check login
if (!userRole) {
    window.location.href = "index.html";
}

// Welcome message
document.getElementById("welcomeMessage").textContent =
    "Welcome, " + userRole + "!";

// Set minimum appointment date
const dateInput = document.getElementById("date");

const today = new Date();
const localDate = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

dateInput.min = localDate;

// Appointment form
const appointmentForm =
    document.getElementById("appointmentForm");

appointmentForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const patientName =
        document.getElementById("patientName").value.trim();

    const phone =
        document.getElementById("phone").value.trim();

    const specialization =
        document.getElementById("specialization").value;

    const doctor =
        document.getElementById("doctor").value;

    const date = dateInput.value;

    const time =
        document.getElementById("time").value;

    const reason =
        document.getElementById("reason").value.trim();

    if (!/^[0-9]{10}$/.test(phone)) {
        alert("Please enter a valid 10-digit phone number");
        return;
    }

    if (date < localDate) {
        alert("Please select today or a future date");
        return;
    }

    // Display confirmation
    document.getElementById("confirmation").innerHTML =
        "Appointment Request Submitted Successfully!<br>" +
        "Patient: " + patientName +
        "<br>Doctor: " + doctor +
        "<br>Specialization: " + specialization +
        "<br>Date: " + date +
        "<br>Time: " + time;

    appointmentForm.reset();
    dateInput.min = localDate;

});

// Logout
document.getElementById("logoutBtn").addEventListener("click", function() {

    sessionStorage.removeItem("userRole");

    window.location.href = "index.html";

});
