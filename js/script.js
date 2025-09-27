// Welcome message with user name
document.addEventListener("DOMContentLoaded", function () {
    let name = prompt("Please enter your name:");
    if (name) {
      document.getElementById("welcome").textContent = "Hi " + name + ", Welcome to GlowSkin";
    }
  });
  
  // Form validation
  document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault();
  
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let messageText = document.getElementById("messageText").value.trim();
  
    if (!name || !email || !phone || !messageText) {
      alert("All fields are required!");
      return;
    }
  
    if (!/^[0-9]+$/.test(phone)) {
      alert("Phone number must contain only numbers!");
      return;
    }
  
    // Show submitted data
    document.getElementById("formOutput").innerHTML = `
      <h3>Submitted Data:</h3>
      <p><b>Name:</b> ${name}</p>
      <p><b>Email:</b> ${email}</p>
      <p><b>Phone:</b> ${phone}</p>
      <p><b>Message:</b> ${messageText}</p>
    `;
  
    // Reset form
    document.getElementById("contactForm").reset();
  });
  