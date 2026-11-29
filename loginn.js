const form = document.querySelector('form');
const email = document.querySelector('input[type="email"]');
const password = document.querySelector('input[type="password"]');
const eye = document.querySelector('.eye-icon');
const remember = document.querySelector('input[type="checkbox"]');
const loginBtn = document.querySelector('.submit-btn');

// 1. Show / Hide Password
eye.addEventListener('click', function () {
    password.type = password.type === 'password' ? 'text' : 'password';
    eye.classList.toggle('fa-eye-slash');
});

// 2. Remember Email
if (localStorage.getItem('savedEmail')) {
    email.value = localStorage.getItem('savedEmail');
    remember.checked = true;
}

// 3. Login Validation
form.addEventListener('submit', function (e) {
    e.preventDefault();

    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email.value.trim() || !password.value) {
        alert('Please fill in all fields!');
        return;
    }

    if (!pattern.test(email.value) || password.value.length < 8) {
        alert('Invalid Email or Password!');
        return;
    }

    // 4. Save Email
    if (remember.checked)
        localStorage.setItem('savedEmail', email.value);
    else
        localStorage.removeItem('savedEmail');

    // 5. Loading Animation
    loginBtn.disabled = true;
    loginBtn.textContent = 'Loading...';

    setTimeout(function () {
        alert('Welcome to CineVerse!');
        loginBtn.disabled = false;
        loginBtn.innerHTML = 'Log In <i class="fa-solid fa-arrow-right"></i>';
        form.reset();
    }, 1500);
});