// Show and Hide Password
const password = document.querySelector('input[type="password"]');
const eye = document.querySelector('.eye-icon');

eye.addEventListener('click', function () {
    if (password.type === 'password') {
        password.type = 'text';
        eye.classList.replace('fa-eye', 'fa-eye-slash');
    } else {
        password.type = 'password';
        eye.classList.replace('fa-eye-slash', 'fa-eye');
    }
});

// Login Validation
const form = document.querySelector('form');

form.addEventListener('submit', function (e) {
    e.preventDefault();

    const email = document.querySelector('input[type="email"]').value;
    const pass = password.value;

    if (email === '' || pass === '') {
        alert('Please fill in all fields!');
    } else {
        alert('Welcome to CineVerse!');
    }
});