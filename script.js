// Welcome message
window.onload = function () {
    console.log("Netflix Clone Loaded Successfully");
};

// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function (e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});

// Sign In button
const signInBtn = document.querySelector(".signin");

signInBtn.addEventListener("click", function () {
    alert("Sign In feature coming soon!");
});

// Get Started button
const startBtn = document.querySelector(".email-box button");

startBtn.addEventListener("click", function () {

    const email = document.querySelector(".email-box input").value.trim();

    if (email === "") {
        alert("Please enter your email.");
    } else {
        alert("Welcome! Your email is: " + email);
    }

});

// Movie hover effect
const movies = document.querySelectorAll(".row img");

movies.forEach(movie => {

    movie.addEventListener("mouseenter", function () {
        movie.style.transform = "scale(1.1)";
    });

    movie.addEventListener("mouseleave", function () {
        movie.style.transform = "scale(1)";
    });

});