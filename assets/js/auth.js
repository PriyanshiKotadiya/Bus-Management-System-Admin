document.addEventListener("DOMContentLoaded", function () {
    const loginForm = document.querySelector("form");

    if (loginForm) {
        loginForm.addEventListener("submit", function (event) {
            event.preventDefault(); // Prevent page reload

            const email = document.getElementById("example-email").value;
            const password = document.getElementById("example-password").value;

            auth.signInWithEmailAndPassword(email, password)
                .then((userCredential) => {
                    alert("✅ Login Successful!");
                    console.log("User:", userCredential.user);
                    window.location.href = "dashboard.html"; // Redirect to dashboard
                })
                .catch((error) => {
                    alert("❌ Error: " + error.message);
                    console.error("Login Error:", error);
                });
        });
    }
});
