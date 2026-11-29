const form = document.querySelector('form');
const email = document.querySelector('input[type="email"]');
const password = document.querySelector('input[type="password"]');
const eye = document.querySelector('.eye-icon');
const remember = document.querySelector('input[type="checkbox"]');
const loginBtn = document.querySelector('.submit-btn');

// 1. Show and Hide Password
eye.addEventListener('click', function () {
    password.type = password.type === 'password' ? 'text' : 'password';
    eye.classList.toggle('fa-eye-slash');
});

// 2. Remember Email
if (localStorage.getItem('savedEmail')) {
    email.value = localStorage.getItem('savedEmail');
    remember.checked = true;
}

// 3. Email Validation
email.addEventListener('blur', function () {
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email.value && !pattern.test(email.value)) {
        alert('Invalid Email Address!');
    }
});

// 4. Password Length Check
password.addEventListener('blur', function () {
    if (password.value && password.value.length < 8) {
        alert('Password must be at least 8 characters!');
    }
});

// 5. Login Validation
form.addEventListener('submit', function (e) {
    e.preventDefault();

    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email.value.trim() || !password.value) {
        alert('Please fill in all fields!');
        return;
    }

    if (!pattern.test(email.value)) {
        alert('Please enter a valid email!');
        return;
    }

    if (password.value.length < 8) {
        alert('Password is too short!');
        return;
    }

    // Save Email
    if (remember.checked) {
        localStorage.setItem('savedEmail', email.value);
    } else {
        localStorage.removeItem('savedEmail');
    }

    // 6. Loading Animation
    loginBtn.disabled = true;
    loginBtn.textContent = 'Loading...';

    setTimeout(function () {
        alert('Welcome to CineVerse!');
        loginBtn.disabled = false;
        loginBtn.innerHTML = 'Log In <i class="fa-solid fa-arrow-right"></i>';
        form.reset();
    }, 1500);
});

// 7. Enter Key Support
password.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        form.requestSubmit();
    }
});

// 8. Auto Focus
if (!email.value) {
    email.focus();
}