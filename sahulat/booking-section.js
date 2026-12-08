const dbForm = document.getElementById('directForm');
const $id = (id) => document.getElementById(id);

// Block past dates
$id('db_date').min = new Date().toISOString().slice(0, 10);

dbForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const v = (k) => $id('db_' + k).value.trim();
    const picked = [...dbForm.querySelectorAll('input[name="provider"]:checked')];
    const today = new Date().toISOString().slice(0, 10);
    const errors = {};

    // Validation
    if (!picked.length) errors.provider = 'Select at least one provider.';
    if (v('name').length < 3) errors.name = 'Enter your full name (at least 3 letters).';
    if (!/^(03\d{9}|\+923\d{9})$/.test(v('phone').replace(/[\s-]/g, ''))) errors.phone = 'Enter a valid mobile number, e.g. 0300 1234567.';
    if (!v('area')) errors.area = 'Choose your area.';
    if (!v('date')) errors.date = 'Pick a date.';
    else if (v('date') < today) errors.date = 'Date cannot be in the past.';
    if (!v('slot')) errors.slot = 'Choose a time slot.';
    if (v('notes').length < 5) errors.notes = 'Add a short note (at least 5 characters).';

    // Show / clear error messages
    ['provider', 'name', 'phone', 'area', 'date', 'slot', 'notes'].forEach((k) => {
        $id('db_' + k + '_err').textContent = errors[k] || '';
        const input = $id('db_' + k);
        if (input) input.classList.toggle('bad', !!errors[k]);
    });
    const firstError = Object.keys(errors)[0];
    if (firstError) {
        const target = $id('db_' + firstError) || dbForm.querySelector('input[name="provider"]');
        return target.focus();
    }

    // Save one booking per selected provider (same format as the main site)
    let saved = [];
    try { saved = JSON.parse(localStorage.getItem('sl_bookings')) || []; } catch (err) { }

    const refs = picked.map((box, i) => {
        const ref = 'SH' + (Date.now() + i).toString().slice(-6);
        saved.unshift({
            ref, pid: Number(box.value), provider: box.dataset.name, service: box.dataset.service,
            name: v('name'), phone: v('phone'), area: v('area'), date: v('date'), slot: v('slot'),
            notes: v('notes'), status: 'Pending', created: Date.now(),
        });
        return ref;
    });
    localStorage.setItem('sl_bookings', JSON.stringify(saved));

    // Success message
    const ok = $id('db_ok');
    ok.textContent = `Booking received for ${picked.length} provider(s). Reference: ${refs.join(', ')}. See "My Bookings" for status.`;
    ok.classList.remove('hidden');
    dbForm.reset();
    ok.scrollIntoView({ behavior: 'smooth', block: 'center' });
});