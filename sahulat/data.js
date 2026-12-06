// Fallback data (used when providers.json is not found). Replace by dropping the official providers.json beside index.html.
const P = (id, name, service, category, areas, rating, reviews, exp, min, max, bio, verified = true) => ({ id, name, service, category, areas, rating, reviews, exp, min, max, bio, verified });
window.PROVIDERS = [
    P(1, "Ahmed Raza", "AC Technician", "Home Services", ["DHA", "Clifton"], 4.8, 212, 9, 1500, 4500, "Installation, gas refill and servicing for all split and window ACs."),
    P(2, "Bilal Electric Works", "Electrician", "Home Services", ["Gulshan", "North Nazimabad"], 4.6, 148, 7, 800, 3000, "Wiring, DB boxes, fans and emergency fault finding."),
    P(3, "Sana Cleaning Co.", "Home Deep Cleaning", "Home Services", ["DHA", "PECHS", "Clifton"], 4.9, 305, 6, 3500, 9000, "Trained female staff for kitchen, bathroom and full-home cleaning."),
    P(4, "Rizwan Plumbing", "Plumber", "Home Services", ["Gulshan", "PECHS"], 4.4, 97, 11, 700, 2500, "Leakages, geysers, tank cleaning and bathroom fittings.", false),
    P(5, "Dr. Ayesha Khan", "General Physician", "Health", ["Clifton", "DHA"], 4.9, 420, 12, 1500, 2500, "Family medicine with in-clinic and video consultations."),
    P(6, "Dr. Imran Siddiqui", "Dermatologist", "Health", ["PECHS", "North Nazimabad"], 4.7, 260, 10, 2000, 3500, "Skin, hair and allergy care for adults and teens."),
    P(7, "CareNow Home Lab", "Home Lab Tests", "Health", ["Gulshan", "DHA", "PECHS"], 4.5, 180, 5, 500, 6000, "Sample collection at home, reports on WhatsApp in 24 hours.", false),
    P(8, "PayEasy Agent", "Utility Bill Payments", "Bills & Top-ups", ["Gulshan", "Clifton", "PECHS"], 4.6, 512, 4, 100, 500, "Electricity, gas, water and internet bills paid same day."),
    P(9, "Top-up Hub", "Mobile & Internet Top-ups", "Bills & Top-ups", ["DHA", "North Nazimabad"], 4.3, 76, 3, 100, 1000, "Instant recharge for Jazz, Zong, Telenor and Ufone.", false),
    P(10, "Ms. Hina Farooq", "Math & Physics Tutor", "Education", ["PECHS", "Gulshan"], 4.9, 134, 8, 8000, 15000, "Matric to A-levels, small groups at your home or online."),
    P(11, "Sir Danish Academy", "English & IELTS Coach", "Education", ["Clifton", "DHA"], 4.7, 119, 9, 10000, 20000, "IELTS bands 7+, spoken English and writing support."),
    P(12, "Quran Home Tutor – Qari Yusuf", "Quran Teacher", "Education", ["North Nazimabad", "Gulshan"], 4.8, 201, 15, 6000, 10000, "Nazra and Tajweed for children and adults.")
];