// Contact form submission simulation

document.getElementById("contactForm").addEventListener("submit", function(e) {

  e.preventDefault();

  

  const name = document.getElementById("name").value;

  const message = document.getElementById("formMessage");

  

  message.style.color = "green";

  message.innerText = `Thank you, ${name}! Your message has been sent.`;

  

  this.reset();

});