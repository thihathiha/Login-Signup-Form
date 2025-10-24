const toggleBtn = document.getElementById("toggleBtn");
const bgBox = document.getElementById("bgbox");
const form = document.getElementById("form");
const head1 = document.getElementById("head1");
const head2 = document.getElementById("head2");
const btn = document.getElementById("btn");
const nameBox = document.getElementById("name");

toggleBtn.addEventListener("click", () => {
    bgBox.classList.toggle("bgboxani");
    form.classList.toggle("formani");
    head1.textContent = head1.textContent === "Sign In" ? "Create Account" : "Sign In";
    head2.textContent = head2.textContent === "Hello, Friend!" ? "Welcome Back!" : "Hello, Friend!";
    toggleBtn.textContent = toggleBtn.textContent === "sign up" ? "sign in" : "sign up";
    btn.textContent = btn.textContent === "sign in" ? "sign up" : "sign in";
    nameBox.classList.toggle("hide");
});