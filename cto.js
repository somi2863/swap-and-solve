
const yearSpan = document.getElementById('year');
if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
}


const form = document.getElementById('signup-form');


const namePattern = /^[A-Za-z\s]+$/;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^\d{3}-\d{3}-\d{4}$/;

if (form) {
    form.addEventListener('submit', function(e) {

        e.preventDefault();


        const nameInput = document.getElementById('name');
        const ageInput = document.getElementById('age');
        const emailInput = document.getElementById('email');
        const phoneInput = document.getElementById('phone');

        const nameError = document.getElementById('name-error');
        const ageError = document.getElementById('age-error');
        const emailError = document.getElementById('email-error');
        const phoneError = document.getElementById('phone-error');
        const successMsg = document.getElementById('success-msg');

        let isValid = true;

        nameError.style.display = 'none';
        ageError.style.display = 'none';
        emailError.style.display = 'none';
        phoneError.style.display = 'none';
        successMsg.textContent = '';


        if (!namePattern.test(nameInput.value)) {
            nameError.textContent = "Name must contain only letters (No numbers).";
            nameError.style.display = 'block';
            isValid = false;
        }

        const ageValue = parseInt(ageInput.value);
        if (!ageValue || ageValue < 1 || ageValue > 120) {
            ageError.textContent = "Please enter a valid age (1-120).";
            ageError.style.display = 'block';
            isValid = false;
        }

        if (!emailPattern.test(emailInput.value)) {
            emailError.textContent = "Invalid email format.";
            emailError.style.display = 'block';
            isValid = false;
        }

        if (!phonePattern.test(phoneInput.value)) {
            phoneError.textContent = "Format must be: 123-456-7890";
            phoneError.style.display = 'block';
            isValid = false;
        }

        if (isValid) {
            successMsg.textContent = "Welcome! You have successfully signed up.";
            successMsg.style.color = "green";
            form.reset();
        }
    });
}