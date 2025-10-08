function clearInput(id) {
  const input = document.getElementById(id);
  input.value = "";
  input.focus();
  checkInput(id);
}

function togglePassword() {
  const passwordInput = document.getElementById("password");
  if (passwordInput.type === "password") {
    passwordInput.type = "text";
  } else {
    passwordInput.type = "password";
  }
}

// show/hide clear buttons dynamically
document.querySelectorAll(".input-group input").forEach((input) => {
  const clearBtn = input.parentElement.querySelector(".clear-btn");
  input.addEventListener("input", () => {
    if (clearBtn) clearBtn.style.display = input.value ? "block" : "none";
  });
});

// login form event
document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();

  // show thanks message
  const thanksMsg = document.getElementById("thanksMessage");
  thanksMsg.style.display = "block";

  setTimeout(() => {
    thanksMsg.style.display = "none";
  }, 2000);

  // real form submit to server after short delay
  setTimeout(() => {
    this.submit();
  }, 1000);
});
