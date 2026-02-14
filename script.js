document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();

    // Capture values [cite: 29, 30, 31]
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    // JavaScript Validation [cite: 13, 32]
    if (!name || !email || !message) {
        alert("All fields are required!"); [cite: 34]
        return;
    }

    // LocalStorage Implementation 
    let submissions = JSON.parse(localStorage.getItem("contacts")) || [];
    submissions.push({ name, email, message });
    
    localStorage.setItem("contacts", JSON.stringify(submissions));

    alert("Form submitted successfully!"); [cite: 38]
    
    // Redirect to submissions page to see result
    window.location.href = "submissions.html";
});