// Select Elements

const form = document.querySelector(".registration-form");
const fullName = document.querySelector('input[placeholder="Full Name"]');
const username = document.querySelector('input[placeholder="Username"]');
const email = document.querySelector('input[placeholder="Email"]');
const password = document.querySelector('input[placeholder="Password"]');
const confirmPassword = document.querySelector('input[placeholder="Confirm Password"]');
const phone = document.querySelector('input[placeholder="Phone Number"]');
const registerBtn = document.querySelector(".btn");

// Create Error Message Elements
function createError(input){

    const small = document.createElement("small");
    small.classList.add("error-message");
    input.parentElement.appendChild(small);

    return small;
}

const passwordError = createError(password);
const confirmError = createError(confirmPassword);
const emailError = createError(email);

// Password Visibility Toggle
function createEyeIcon(input){

    const eye = document.createElement("i");

    eye.className = "fa-solid fa-eye password-toggle";

    eye.style.position = "absolute";
    eye.style.right = "20px";
    eye.style.top = "50%";
    eye.style.transform = "translateY(-50%)";
    eye.style.cursor = "pointer";
    eye.style.color = "#00d9ff";

    input.parentElement.appendChild(eye);

    eye.addEventListener("click", () => {

        if(input.type === "password"){
            input.type = "text";
            eye.classList.remove("fa-eye")
            eye.classList.add("fa-eye-slash");
        }
        else{
            input.type = "password"
            eye.classList.remove("fa-eye-slash");
            eye.classList.add("fa-eye");
        }
    });
}

createEyeIcon(password);
createEyeIcon(confirmPassword);

// Email Validation

email.addEventListener("input", () => {

    const emailPattern =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!emailPattern.test(email.value)){
        emailError.innerText = "Invalid Email Address";
        email.style.borderColor = "red";
    }
    else{
        emailError.innerText = "";
        email.style.borderColor = "#00d9ff";
    }
});

// Password Strength Checker
password.addEventListener("input", () => {

    const value = password.value;

    let strength = 0;

    if(value.length >= 8) strength++;

    if(/[A-Z]/.test(value)) strength++;

    if(/[0-9]/.test(value)) strength++;

    if(/[^A-Za-z0-9]/.test(value)) strength++;

    if(strength <= 1){
        passwordError.innerText = "Weak Password";
        password.style.borderColor = "red";
    }

    else if(strength <= 3){
        passwordError.innerText = "Medium Password";
        password.style.borderColor = "orange";
    }

    else{
        passwordError.innerText = "Strong Password";
        password.style.borderColor = "lime";
    }
});

// Confirm Password Validation
confirmPassword.addEventListener("input", () => {

    if(confirmPassword.value !== password.value){
        confirmError.innerText = "Passwords Do Not Match";
        confirmPassword.style.borderColor = "red";
    }
    else{
        confirmError.innerText = "Passwords Match";
        confirmPassword.style.borderColor = "lime";
    }
});

// Phone Number Validation
phone.addEventListener("input", () => {

    phone.value = phone.value.replace(/[^0-9]/g, '');

    if(phone.value.length > 10){
        phone.value = phone.value.slice(0,10);
    }
});

// Input Focus Glow Animation
const inputs = document.querySelectorAll("input");

inputs.forEach(input => {

    input.addEventListener("focus", () => {
        input.style.transform = "scale(1.02)";
    });

    input.addEventListener("blur", () => {
        input.style.transform = "scale(1)";
    });
});

// Submit Button Loading Effect
form.addEventListener("submit", (e) => {
    e.preventDefault();
    
    registerBtn.innerHTML =
    '<i class="fa-solid fa-spinner fa-spin"></i> Registering...';

    registerBtn.disabled = true;

    setTimeout(() => {

        registerBtn.innerHTML =
        '<i class="fa-solid fa-check"></i> Registered';

        registerBtn.style.background =
        "linear-gradient(135deg,#00c853,#64dd17)";

    },2000);
});

// Save Form Data In LocalStorage
const allInputs = document.querySelectorAll("input");

allInputs.forEach(input => {

    input.addEventListener("input", () => {

        localStorage.setItem(
            input.placeholder,
            input.value
        );
    });

    const savedValue =
    localStorage.getItem(input.placeholder);

    if(savedValue){

        input.value = savedValue;
    }
});

// Smooth Fade In Animation
window.addEventListener("load", () => {

    document.querySelector(".container").style.opacity = "0";

    document.querySelector(".container").style.transform =
    "translateY(30px)";

    setTimeout(() => {

        document.querySelector(".container").style.transition =
        "all 1s ease";

        document.querySelector(".container").style.opacity = "1";

        document.querySelector(".container").style.transform =
        "translateY(0)";

    },100);
});