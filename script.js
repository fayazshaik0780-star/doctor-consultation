
// Select elements
const patientBtn = document.getElementById("patientBtn");
const doctorBtn = document.getElementById("doctorBtn");

const loginForm = document.getElementById("loginForm");
const password = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");

let selectedRole = "Patient";

// Patient button
patientBtn.addEventListener("click", function () {
    selectedRole = "Patient";

    patientBtn.classList.add("active");
    doctorBtn.classList.remove("active");
});

// Doctor button
doctorBtn.addEventListener("click", function () {
    selectedRole = "Doctor";

    doctorBtn.classList.add("active");
    patientBtn.classList.remove("active");
});

// Show / Hide password
togglePassword.addEventListener("click", function () {

    if (password.type === "password") {
        password.type = "text";
        togglePassword.textContent = "Hide";
    } else {
        password.type = "password";
        togglePassword.textContent = "Show";
    }

});

// Login form
loginForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const passwordValue = password.value.trim();

    if (email === "" || passwordValue === "") {
        alert("Please enter email and password");
        return;
    }

    // Store role for next page
    sessionStorage.setItem("userRole", selectedRole);

    // Redirect to appointment page
    window.location.href = "appointment.html";

});
