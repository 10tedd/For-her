document.addEventListener('DOMContentLoaded', (event) => {
    const revealButton = document.getElementById('revealButton');
    const secretMessage = document.getElementById('secretMessage');

    revealButton.addEventListener('click', () => {
        // This will remove the 'hidden' class, making the message visible
        secretMessage.classList.remove('hidden');
        // Optionally, you can hide the button after it's clicked
        revealButton.style.display = 'none';
    });
});