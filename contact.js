document.addEventListener('DOMContentLoaded', () => {
    // Get the login button element (reused from header)
    const loginBtn = document.getElementById('login-button');

    // Handle login button click (reused from other pages)
    if (loginBtn) {
        loginBtn.addEventListener('click', (event) => {
            event.preventDefault();
            console.log('Login button clicked from Contact Page!');
            alert('Login functionality will be implemented later.');
        });
    }

    // Get the contact form element
    const contactForm = document.querySelector('.contact-form');

    // Handle contact form submission
    if (contactForm) {
        contactForm.addEventListener('submit', (event) => {
            event.preventDefault(); // Prevent default form submission

            // Collect form data
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value;

            console.log('Contact form submitted:');
            console.log(`Name: ${name}`);
            console.log(`Email: ${email}`);
            console.log(`Subject: ${subject}`);
            console.log(`Message: ${message}`);

            // In a real application, you would send this data to a backend server
            // using fetch() or XMLHttpRequest.
            alert('Thank you for your message! We will get back to you soon. (This is a simulation)');

            // Optionally clear the form after submission
            contactForm.reset();
        });
    }
});