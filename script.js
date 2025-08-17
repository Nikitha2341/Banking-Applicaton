// Contact form validation
document.getElementById('contact-form').addEventListener('submit', function(event) {
    event.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    if (name && email && message) {
        alert('Message sent successfully!');
        // Here you would normally send the data to a server
        document.getElementById('contact-form').reset();
    } else {
        alert('Please fill in all fields.');
    }
});
