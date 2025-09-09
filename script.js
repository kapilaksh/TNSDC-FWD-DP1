// Smooth scrolling
document.querySelectorAll("nav ul li a").forEach(link => {
  link.addEventListener("click", function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href"))
      .scrollIntoView({ behavior: "smooth" });
  });
});

// Contact form validation
document.querySelector("form").addEventListener("submit", function(e) {
  e.preventDefault();
  const name = this.querySelector("input[placeholder='Your Name']").value.trim();
  const email = this.querySelector("input[placeholder='Your Email']").value.trim();
  const message = this.querySelector("textarea").value.trim();

  if (!name || !email || !message) {
    alert("⚠️ Please fill in all fields.");
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    alert("⚠️ Enter a valid email.");
  } else {
    alert("✅ Thank you, " + name + "! Your message has been sent.");
    this.reset();
  }
});