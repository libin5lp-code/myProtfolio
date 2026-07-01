// Select Form
const form = document.getElementById("contact-form");

const nameField = document.getElementById("name-field");
const emailField = document.getElementById("email-field");
const subjectField = document.getElementById("subject-field");
const messageField = document.getElementById("message-field");

const formMessage = document.getElementById("form-message");

// Form Submit
form.addEventListener("submit", function (e) {
  e.preventDefault();

  // Remove old message
  formMessage.innerText = "";
  formMessage.style.color = "red";

  // Get Values
  let name = nameField.value.trim();
  let email = emailField.value.trim();
  let subject = subjectField.value.trim();
  let message = messageField.value.trim();

  // Email Regex
  let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Validation
  if (name === "") {
    formMessage.innerText = "Please enter your name.";
    return;
  }

  if (name.length < 3) {
    formMessage.innerText = "Name must contain at least 3 characters.";
    return;
  }

  if (!emailPattern.test(email)) {
    formMessage.innerText = "Please enter a valid email address.";
    return;
  }

  if (subject === "") {
    formMessage.innerText = "Please enter a subject.";
    return;
  }

  if (subject.length < 5) {
    formMessage.innerText = "Subject must contain at least 5 characters.";
    return;
  }

  if (message === "") {
    formMessage.innerText = "Please enter your message.";
    return;
  }

  if (message.length < 10) {
    formMessage.innerText = "Message must contain at least 10 characters.";
    return;
  }

  // Success
  // Send Email using EmailJS
emailjs
  .sendForm(
    "service_runenpr",
    "template_hpn2m38",
    form
  )
  .then(function () {
    formMessage.style.color = "green";
    formMessage.innerText = "Message sent successfully!";

    form.reset();
  })
  .catch(function (error) {
    formMessage.style.color = "red";
    formMessage.innerText = "Failed to send message!";

    console.log(error);
  });


});