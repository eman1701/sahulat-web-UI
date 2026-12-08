// Adds a new review card to the list (UI only, not saved after refresh)
const rvForm = document.getElementById('reviewForm');

rvForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('rv_name').value.trim();
    const text = document.getElementById('rv_text').value.trim();
    const rating = rvForm.querySelector('input[name="rating"]:checked');
    const err = document.getElementById('rv_err');

    // Validate
    if (name.length < 2) return (err.textContent = 'Please enter your name.');
    if (!rating) return (err.textContent = 'Please choose a star rating.');
    if (text.length < 5) return (err.textContent = 'Please write a short review (5+ characters).');
    err.textContent = '';

    // Build card from template (textContent keeps user input safe)
    const card = document.getElementById('reviewTpl').content.cloneNode(true);
    const stars = Number(rating.value);
    card.querySelector('[data-r="initials"]').textContent = name.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase();
    card.querySelector('[data-r="name"]').textContent = name;
    card.querySelector('[data-r="text"]').textContent = text;
    card.querySelector('[data-r="stars"]').innerHTML = '★'.repeat(stars) + '<span class="text-gray-300">' + '★'.repeat(5 - stars) + '</span>';

    document.getElementById('reviewList').prepend(card);
    const count = document.getElementById('reviewCount');
    count.textContent = Number(count.textContent) + 1;

    // Reset, close the box, show thank-you
    rvForm.reset();
    document.getElementById('reviewBox').open = false;
    const ok = document.getElementById('rv_ok');
    ok.classList.remove('hidden');
    setTimeout(() => ok.classList.add('hidden'), 4000);
});