
/* SAI REFRIGERATOR - PREMIUM JAVASCRIPT */

// 1. Welcome Message
window.addEventListener("load", function () {
    console.log("Welcome to SAI REFRIGERATOR!");
});

// 2. Smooth Scrolling
document.querySelectorAll('nav a').forEach(function(link) {
    link.addEventListener('click', function(event) {
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            event.preventDefault();
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// 3. Scroll Reveal Animation
const observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, {
    threshold: 0.15
});

document.querySelectorAll('.card, .about, .contact')
.forEach(function(element) {
    element.classList.add("reveal");
    observer.observe(element);
});

// 4. Back To Top Button
const topButton = document.createElement("button");

topButton.innerHTML = "↑";
topButton.id = "backToTop";
topButton.title = "Back to top";

document.body.appendChild(topButton);

topButton.style.cssText = `
position:fixed;
bottom:25px;
right:20px;
width:45px;
height:45px;
border:none;
border-radius:50%;
background:#d4af37;
color:#111;
font-size:25px;
font-weight:bold;
cursor:pointer;
display:none;
z-index:999;
`;

window.addEventListener("scroll", function() {
    topButton.style.display =
        window.scrollY > 300 ? "block" : "none";
});

topButton.addEventListener("click", function() {
    window.scrollTo({
        top:0,
        behavior:"smooth"
    });
});

// 5. WhatsApp Enquiry
function sendWhatsApp() {
    const phone = "91XXXXXXXXXX";
    const message = encodeURIComponent(
        "Hello SAI REFRIGERATOR, I need refrigerator repair service."
    );

    window.open(
        "https://wa.me/" + phone + "?text=" + message,
        "_blank"
    );
}

// 6. Current Year
const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}
