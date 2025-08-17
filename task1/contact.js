document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();
  
  // Reset error messages
  document.querySelectorAll('.error-message').forEach(el => {
    el.style.display = 'none';
  });
  
  // Validate form
  const name = document.getElementById('name');
  const email = document.getElementById('email');
  const message = document.getElementById('message');
  let isValid = true;
  
  // Name validation
  if (!name.value.trim()) {
    document.getElementById('nameError').textContent = 'Name is required';
    document.getElementById('nameError').style.display = 'block';
    isValid = false;
  }
  
  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email.value.trim()) {
    document.getElementById('emailError').textContent = 'Email is required';
    document.getElementById('emailError').style.display = 'block';
    isValid = false;
  } else if (!emailRegex.test(email.value)) {
    document.getElementById('emailError').textContent = 'Please enter a valid email';
    document.getElementById('emailError').style.display = 'block';
    isValid = false;
  }
  
  // Message validation
  if (!message.value.trim()) {
    document.getElementById('messageError').textContent = 'Message is required';
    document.getElementById('messageError').style.display = 'block';
    isValid = false;
  } else if (message.value.trim().length < 10) {
    document.getElementById('messageError').textContent = 'Message must be at least 10 characters';
    document.getElementById('messageError').style.display = 'block';
    isValid = false;
  }
  
  // If form is valid, submit (in a real app, you would send to server)
  if (isValid) {
    alert('Form submitted successfully!');
    this.reset();
  }
});