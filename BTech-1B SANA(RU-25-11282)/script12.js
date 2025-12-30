// script12.js

document.addEventListener('DOMContentLoaded', function() {
    const recForm = document.getElementById('rec-form');
    const recList = document.getElementById('rec-list');

    recForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const name = document.getElementById('rec-name').value.trim();
        const text = document.getElementById('rec-text').value.trim();

        if (name && text) {
            // Create new recommendation element
            const newRec = document.createElement('div');
            newRec.className = 'recommendation';
            newRec.innerHTML = `<p>"${text}" - ${name}</p>`;

            // Add to list
            recList.appendChild(newRec);

            // Clear form
            recForm.reset();

            // Show pop-up
            alert('Thank you for your recommendation!');
        }
    });
});