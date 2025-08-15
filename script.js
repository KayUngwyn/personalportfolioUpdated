let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x')
    navbar.classList.toggle('active');
}

const form = document.getElementById('contact-form');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const formData = new FormData(form);

  try {
    const response = await fetch(form.action, {
      method: form.method,
      headers: {
        'Accept': 'application/json'
      },
      body: formData
    });

    if (response.ok) {
      let successMessage = document.getElementById('success-message');

      if (!successMessage) {
        successMessage = document.createElement('div');
        successMessage.id = 'success-message';
        form.parentNode.insertBefore(successMessage, form.nextSibling);
      }

      successMessage.textContent = 'Your message has been sent successfully! Thank you for reaching out.';

      // Apply nicer styles
      successMessage.style.color = '#2b2b2b';
      successMessage.style.fontSize = '2.4rem';
      successMessage.style.fontWeight = '600';
      successMessage.style.marginTop = '2rem';
      successMessage.style.textAlign = 'center';
      successMessage.style.padding = '1.5rem 3rem';
      successMessage.style.borderRadius = '1rem';

      // Transparent background with blur effect (glassmorphism)
      successMessage.style.background = 'rgba(255, 255, 255, 0.3)';
      successMessage.style.backdropFilter = 'blur(10px)';
      successMessage.style.webkitBackdropFilter = 'blur(10px)';

      // Optional subtle shadow for depth
      successMessage.style.boxShadow = '0 8px 32px 0 rgba(31, 38, 135, 0.1)';

      // Change font-family to Poppins (make sure it's imported in your HTML head)
      successMessage.style.fontFamily = "'Poppins', sans-serif";

      form.reset();
    } else {
      alert('Oops! There was a problem submitting your form');
    }
  } catch (error) {
    alert('Oops! There was a problem submitting your form');
  }
});
