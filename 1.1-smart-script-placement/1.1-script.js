
// Get references to the DOM elements
const messageInfo = document.getElementById('message');
const button = document.getElementById('revealBtn');

// Add click event listener to the button
button.addEventListener('click', function() {
    // Change the paragraph text
    messageInfo.textContent = 'JavaScript is running!';
    
    // Change the button text
    button.textContent = 'Done!';
});