// =====================================================
//  CineVerse - login.js
//  Events: onload, onscroll, onclick, onchange,
//          onfocus, onblur, oninput, onsubmit
// =====================================================

// ===== Page elements =====
var navbar      = document.querySelector(".navbar");
var form        = document.querySelector("form");
var emailInput  = document.querySelector('input[type="email"]');
var passInput   = document.querySelector('input[type="password"]');
var eyeIcon     = document.querySelector(".eye-icon");
var submitBtn   = document.querySelector(".submit-btn");
var rememberBox = document.querySelector('.options input[type="checkbox"]');
var socialBtns  = document.querySelectorAll(".social-btn");

// IMPORTANT: stop the browser's built-in validation (required / type=email)
// so our own onsubmit code can run and show our own messages
form.noValidate = true;

// ===== Helper functions =====
function createMessage(afterElement, color) {
  var div = document.createElement("div");
  div.style.color = color;
  div.style.fontSize = "14px";
  div.style.margin = "-10px 0 12px 5px";
  afterElement.after(div);
  return div;
}

// Small popup message (toast)
var toast = document.createElement("div");
toast.style.cssText =
  "position:fixed;bottom:25px;right:25px;padding:14px 22px;" +
  "background:#7540e8;color:white;border-radius:14px;font-size:15px;" +
  "box-shadow:0 5px 25px rgba(0,0,0,.4);opacity:0;" +
  "transition:.4s;z-index:100;pointer-events:none;";
document.body.appendChild(toast);

function showToast(text) {
  toast.innerHTML = text;
  toast.style.opacity = "1";
  setTimeout(function () {
    toast.style.opacity = "0";
  }, 2500);
}

// ===== Error / success message places =====
var emailError = createMessage(emailInput.parentElement, "#ff5c5c");
var passError  = createMessage(passInput.parentElement, "#ff5c5c");
var successMsg = createMessage(submitBtn, "#3ddc84");
successMsg.style.textAlign = "center";
successMsg.style.fontSize = "17px";
successMsg.style.margin = "15px 0 0";

// =====================================================
//  3. Password Requirements box
// =====================================================
var rules = [
  { text: "At least 8 characters",
    test: function (p) { return p.length >= 8; } },
  { text: "Upper & lower case letters",
    test: function (p) { return /[a-z]/.test(p) && /[A-Z]/.test(p); } },
  { text: "At least one number",
    test: function (p) { return /[0-9]/.test(p); } },
  { text: "At least one special character (!@#$%^&*)",
    test: function (p) { return /[!@#$%^&*]/.test(p); } }
];

var messageBox = document.createElement("div");
messageBox.style.cssText =
  "display:none;background:rgba(255,255,255,.07);padding:10px 14px;" +
  "border-radius:10px;margin:-8px 0 15px;font-size:13px;";
var ul = document.createElement("ul");
ul.style.listStyle = "none";
var ruleItems = [];
for (var r = 0; r < rules.length; r++) {
  var li = document.createElement("li");
  li.innerHTML = "• " + rules[r].text;
  li.style.margin = "4px 0";
  ul.appendChild(li);
  ruleItems.push(li);
}
messageBox.appendChild(ul);
passError.after(messageBox);

// Green if the rule is met, red if not
function updateRules() {
  for (var i = 0; i < rules.length; i++) {
    if (rules[i].test(passInput.value)) {
      ruleItems[i].style.color = "#3ddc84";
    } else {
      ruleItems[i].style.color = "#ff5c5c";
    }
  }
}
updateRules();

// =====================================================
//  onload : restore saved email (Remember Me)
// =====================================================
window.onload = function () {
  try {
    var savedEmail = localStorage.getItem("cineverseEmail");
    if (savedEmail) {
      emailInput.value = savedEmail;
      rememberBox.checked = true;
    }
  } catch (e) {}
};

// =====================================================
//  onscroll : navbar shadow while scrolling
// =====================================================
navbar.style.position = "sticky";
navbar.style.top = "0";

window.onscroll = function () {
  if (window.scrollY > 20) {
    navbar.style.boxShadow = "0 5px 25px rgba(0,0,0,.6)";
  } else {
    navbar.style.boxShadow = "none";
  }
};

// =====================================================
//  1. Show / Hide Password -> onclick
// =====================================================
eyeIcon.onclick = function () {
  if (passInput.type == "password") {
    passInput.type = "text";
    eyeIcon.className = "fa-regular fa-eye-slash eye-icon";
  } else {
    passInput.type = "password";
    eyeIcon.className = "fa-regular fa-eye eye-icon";
  }
};

// =====================================================
//  2. Email Focus -> onfocus / onblur
// =====================================================
emailInput.onfocus = function () {
  emailInput.parentElement.style.borderColor = "#9050ff";
};
emailInput.onblur = function () {
  emailInput.parentElement.style.borderColor = "";
};

// =====================================================
//  3. Password Requirements -> onfocus / onblur / oninput
// =====================================================
passInput.onfocus = function () {
  passInput.parentElement.style.borderColor = "#9050ff";
  messageBox.style.display = "block";
  updateRules();
};
passInput.onblur = function () {
  passInput.parentElement.style.borderColor = "";
  messageBox.style.display = "none";
};
passInput.oninput = function () {
  updateRules();
};

// =====================================================
//  onchange : Remember Me checkbox
// =====================================================
rememberBox.onchange = function () {
  if (!rememberBox.checked) {
    try { localStorage.removeItem("cineverseEmail"); } catch (e) {}
  }
};

// =====================================================
//  4. Login Validation -> onsubmit
// =====================================================
form.onsubmit = function (event) {
  event.preventDefault();

  var email = emailInput.value.trim();
  var pass  = passInput.value;
  var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  var valid = true;

  emailError.innerHTML = "";
  passError.innerHTML = "";
  successMsg.innerHTML = "";

  // ---- Email ----
  if (email == "") {
    emailError.innerHTML = "Please enter your email address";
    valid = false;
  } else if (!emailPattern.test(email)) {
    emailError.innerHTML = "Please enter a valid email address";
    valid = false;
  }

  // ---- Password ----
  if (pass == "") {
    passError.innerHTML = "Please enter your password";
    valid = false;
  } else if (pass.length < 8) {
    passError.innerHTML = "Password must be at least 8 characters";
    valid = false;
  } else if (!/[A-Z]/.test(pass)) {
    passError.innerHTML = "Password must contain at least one capital letter";
    valid = false;
  } else if (!/[a-z]/.test(pass)) {
    passError.innerHTML = "Password must contain at least one small letter";
    valid = false;
  } else if (!/[0-9]/.test(pass)) {
    passError.innerHTML = "Password must contain at least one number";
    valid = false;
  } else if (!/[!@#$%^&*]/.test(pass)) {
    passError.innerHTML = "Password must contain at least one special character (!@#$%^&*)";
    valid = false;
  }

  if (!valid) {
    return;
  }

  // ---- Success ----
  successMsg.innerHTML = "Login Successful!";

  // 5. Remember Me -> localStorage
  try {
    if (rememberBox.checked) {
      localStorage.setItem("cineverseEmail", email);
    } else {
      localStorage.removeItem("cineverseEmail");
    }
  } catch (e) {}
};

// =====================================================
//  6. Social Login -> onclick
// =====================================================
for (var s = 0; s < socialBtns.length; s++) {
  socialBtns[s].onclick = function () {
    showToast("Social Login is not connected yet!");
  };
}