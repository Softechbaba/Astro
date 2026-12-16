export const V = '︎';

export const SIGNS = [
  { g: '♈', en: 'Aries', hi: 'Mesha', from: [4, 14], col: '#ff7a6b', t: 'bold beginnings and courage', el: 'Fire', lord: 'Mangal' },
  { g: '♉', en: 'Taurus', hi: 'Vrishabha', from: [5, 15], col: '#6fd8c8', t: 'steadiness, patience and beauty', el: 'Earth', lord: 'Shukra' },
  { g: '♊', en: 'Gemini', hi: 'Mithuna', from: [6, 15], col: '#f5d06f', t: 'curiosity, speech and ideas', el: 'Air', lord: 'Budh' },
  { g: '♋', en: 'Cancer', hi: 'Karka', from: [7, 16], col: '#cdd8ff', t: 'care, home and deep feeling', el: 'Water', lord: 'Chandra' },
  { g: '♌', en: 'Leo', hi: 'Simha', from: [8, 17], col: '#ffb54d', t: 'leadership, warmth and pride', el: 'Fire', lord: 'Surya' },
  { g: '♍', en: 'Virgo', hi: 'Kanya', from: [9, 17], col: '#a6e58f', t: 'precision, service and analysis', el: 'Earth', lord: 'Budh' },
  { g: '♎', en: 'Libra', hi: 'Tula', from: [10, 17], col: '#ffa3cb', t: 'balance, partnership and fairness', el: 'Air', lord: 'Shukra' },
  { g: '♏', en: 'Scorpio', hi: 'Vrischika', from: [11, 16], col: '#c77dff', t: 'intensity, research and transformation', el: 'Water', lord: 'Mangal' },
  { g: '♐', en: 'Sagittarius', hi: 'Dhanu', from: [12, 16], col: '#ff9160', t: 'wisdom, travel and higher learning', el: 'Fire', lord: 'Guru' },
  { g: '♑', en: 'Capricorn', hi: 'Makara', from: [1, 14], col: '#cdb98a', t: 'discipline, ambition and duty', el: 'Earth', lord: 'Shani' },
  { g: '♒', en: 'Aquarius', hi: 'Kumbha', from: [2, 13], col: '#7cc0ff', t: 'vision, community and originality', el: 'Air', lord: 'Shani' },
  { g: '♓', en: 'Pisces', hi: 'Meena', from: [3, 14], col: '#94dcff', t: 'intuition, compassion and faith', el: 'Water', lord: 'Guru' },
];

export const signOf = (m, d) => {
  const k = m * 100 + d; let best = null, bv = -1;
  for (const s of SIGNS) { const v = s.from[0] * 100 + s.from[1]; if (v <= k && v > bv) { bv = v; best = s; } }
  return best || SIGNS[8];
};

export const PKG = [
  { id: 'quick', n: 'Quick astrology consultation', short: 'Quick', a: 499, d: '15 minutes', f: ['One specific concern', 'Online consultation', 'Appointment confirmation'], img: 'moon' },
  { id: 'personal', n: 'Personal astrology consultation', short: 'Personal', a: 1499, d: '30 minutes', f: ['Personalised birth-chart discussion', 'Questions and answers', 'Online video consultation'], feat: true, img: 'sun' },
  { id: 'detailed', n: 'Detailed Kundli analysis', short: 'Detailed Kundli', a: 2999, d: '60 minutes', f: ['Detailed horoscope interpretation', 'Career, relationship and personal life', 'Digital report, where included'], img: 'jupiter' },
  { id: 'match', n: 'Marriage compatibility analysis', short: 'Marriage match', a: 1999, d: '45 minutes', f: ["Couple's horoscope analysis", 'Two birth charts compared', 'Personal consultation'], img: 'venus' },
];

export const SERVICES = [
  ['desk', 'sun', 'Surya', 'Personal horoscope consultation', 'Individual birth-chart interpretation and guidance for the questions on your mind.', 'personal'],
  ['online', 'saturn', 'Shani', 'Career astrology', 'Career direction, professional phases and the timing of important moves.', 'personal'],
  ['jantar', 'neptune', 'Budh', 'Business astrology', 'Astrological perspectives on ventures, partnerships and financial decisions.', 'personal'],
  ['wedding', 'venus', 'Shukra', 'Marriage and Kundli matching', 'Horoscope compatibility, guna milan and marriage-related analysis.', 'match'],
  ['chart', 'astrolabe', 'Kundli', 'Birth chart analysis', 'A detailed reading of your Janam Kundli, house by house.', 'detailed'],
  ['books', 'jupiter', 'Guru', 'Annual horoscope', 'A year-ahead overview of the themes your chart highlights.', 'detailed'],
  ['panchang', 'moon', 'Chandra', 'Muhurat consultation', 'Guidance on auspicious timings for ceremonies, launches and moves.', 'quick'],
  ['gems', 'mars', 'Mangal', 'Gemstone and remedies', 'Traditional perspectives on gemstones and remedies, explained transparently.', 'quick'],
];

export const HELP = [
  ['Career and professional growth', 'Career-related planetary combinations, opportunities and important phases.'],
  ['Business and financial astrology', 'Perspectives on business decisions, partnerships and financial planning.'],
  ['Marriage and relationships', 'Kundli matching, compatibility analysis and relationship consultations.'],
  ['Personal and family guidance', 'Family questions, personal development and life transitions.'],
];

export const PILLARS = [
  ['Academic background', 'A double master’s degree holder who brings a scholar’s discipline to every reading.'],
  ['Personal attention', 'Every consultation begins with understanding your questions, not a script.'],
  ['Traditional knowledge', 'Rooted in established Vedic astrological traditions and methods.'],
  ['Convenient access', 'Connect online from any city in India, or meet in person at the chamber.'],
];

export const STEPS = [
  ['Choose your service', 'Select the consultation that matches your question.'],
  ['Select your appointment', 'Pick an available date and time that suits you.'],
  ['Pay securely online', 'UPI, debit or credit card, or net banking.'],
  ['Connect with your astrologer', 'Get your confirmation and video link on WhatsApp and email.'],
];

export const FAQ = [
  ['How can I book a consultation?', 'Select your preferred service, choose an available slot and complete payment directly on this website.'],
  ['Do you offer online consultations?', 'Yes. Consultations take place over a video call or another mutually agreed digital channel.'],
  ['Do I need to share my birth details?', 'For chart-based consultations you will need your date, time and place of birth. An approximate time still helps.'],
  ['Can I consult from outside your city?', 'Yes. Online appointments let individuals anywhere in India connect without travelling.'],
  ['How do I pay for my consultation?', 'Through supported digital methods including UPI, cards and net banking.'],
  ['Will I receive a Kundli or written report?', 'Written reports can be chosen as a separate service or come included in specific packages.'],
  ['Can I reschedule my appointment?', 'Rescheduling follows the appointment policy shown at the time of booking.'],
  ['Is my personal information confidential?', 'Your personal and birth details are handled confidentially and used only to provide the service you requested.'],
];

export const POSTS = [
  ['desk', 'Basics', 'What is a Janam Kundli and how is it prepared?', '6 min read'],
  ['chart', 'Foundations', 'Understanding the 12 houses in Vedic astrology', '8 min read'],
  ['gems', 'Doshas', 'What is Mangal Dosha?', '5 min read'],
  ['wedding', 'Marriage', 'How does Kundli matching work?', '7 min read'],
  ['jantar', 'Ascendant', 'What is your Ascendant, or Lagna?', '5 min read'],
  ['panchang', 'Birth details', 'Why your birth time matters so much', '4 min read'],
];

export const BOOKS = [
  ['Brihat Parashara Hora Shastra', 'Attributed to Sage Parashara', 'The foundational text of Vedic astrology: houses, yogas and the Vimshottari dasha system.', '#6e1a2b', 'बृहत् पाराशर होरा शास्त्र'],
  ['Brihat Jataka', 'Varahamihira, 6th century', 'A classic, concise treatise on natal astrology by the great astronomer of Ujjain.', '#1f2a6b', 'बृहज्जातक'],
  ['Saravali', 'Kalyana Varma, c. 10th century', 'A wide-ranging work on planetary combinations and their results.', '#1d5a4a', 'सारावली'],
  ['Phaladeepika', 'Mantreswara', 'A South Indian classic on the effects of planets, houses and yogas.', '#5a2a7a', 'फलदीपिका'],
  ['Jataka Parijata', 'Vaidyanatha Dikshita, c. 15th century', 'A detailed reference on horoscopy drawn from earlier masters.', '#7a4a12', 'जातक पारिजात'],
  ['Muhurta Chintamani', 'Rama Daivajna, c. 1600', 'The standard work on choosing auspicious timings, or muhurta.', '#2b4f7a', 'मुहूर्त चिन्तामणि'],
];

export const TESTIMONIALS = [
  ['A. S.', 'Patna', 'Career astrology', 'The consultation was calm and unhurried. He listened first, then walked me through my chart and the timing of my next move in plain language.'],
  ['R. K.', 'Delhi', 'Marriage and Kundli matching', 'We booked a compatibility session before our engagement. Every question from both families was answered patiently, with no pressure at all.'],
  ['P. M.', 'Bengaluru', 'Personal horoscope consultation', 'Booking online from another city was simple, and the video call felt as personal as sitting in his chamber.'],
  ['S. D.', 'Kolkata', 'Muhurat consultation', 'He helped us choose a date for opening our shop and explained the reasoning behind it, which we really appreciated.'],
  ['N. V.', 'Pune', 'Birth chart analysis', 'A thoughtful, detailed reading. I came away with clarity rather than fear, which is exactly what I was hoping for.'],
];

export const NUM = {
  1: 'The pioneer: independent, driven, made to lead.', 2: 'The diplomat: sensitive, cooperative, a natural peacemaker.',
  3: 'The communicator: creative, expressive and social.', 4: 'The builder: practical, loyal, steady under pressure.',
  5: 'The explorer: restless, adaptable, hungry for experience.', 6: 'The nurturer: responsible, caring, devoted to family.',
  7: 'The seeker: reflective, analytical, drawn to deeper truths.', 8: 'The achiever: ambitious, organised, focused on results.',
  9: 'The humanitarian: generous, idealistic, wise beyond years.', 11: 'Master number 11: intuitive, inspiring, spiritually aware.',
  22: 'Master number 22: the master builder of big visions.', 33: 'Master number 33: the compassionate teacher.',
};

export const NUDGE = [
  'Start the thing you have been circling. Momentum loves a first step.',
  'Slow and steady wins today. Tend to what you already have.',
  'Say it out loud. A conversation opens a door.',
  'Come home to yourself. Rest is productive too.',
  'Let your light be seen. Someone needs your warmth.',
  'Put one small thing in perfect order and feel the calm.',
  'Seek balance in a partnership. Listen before you weigh in.',
  'Look beneath the surface. The answer is a layer deeper.',
  'Learn something new. Your horizon wants widening.',
  'Commit to one discipline for the week ahead.',
  'Share an idea with your circle. It may grow beyond you.',
  'Trust your intuition today. Quiet knowing is still knowing.',
];

export const LUCK = [['Red', '#e0383e'], ['White', '#f4f1e8'], ['Green', '#3fae5a'], ['Silver', '#c9ccd6'], ['Gold', '#f2c96d'], ['Emerald', '#1f9d72'], ['Pink', '#ff8fb1'], ['Maroon', '#8d1b33'], ['Yellow', '#ffd54a'], ['Blue', '#3d6fe0'], ['Sky blue', '#7cc7ff'], ['Sea green', '#2fb3a0']];

export const QUIZ = [
  { q: 'What’s on your mind right now?', k: 'topic', o: [['career', 'Career and growth', 'Job, promotion, direction'], ['business', 'Business and money', 'Ventures, partners, finance'], ['love', 'Marriage and love', 'Matching, timing, harmony'], ['family', 'Family and self', 'Home, peace of mind, transitions'], ['muhurat', 'An auspicious date', 'A launch, move or ceremony']] },
  { q: 'When were you born?', k: 'dob', input: true },
  { q: 'How deep would you like to go?', k: 'depth', o: [['quick', 'One sharp question', 'A quick, focused answer'], ['full', 'A real conversation', 'Chart and Q&A, unhurried'], ['deep', 'The complete picture', 'Every area of life, in detail']] },
  { q: 'Do you know your exact birth time?', k: 'time', o: [['yes', 'Yes, to the minute', 'From a certificate or family record'], ['rough', 'Roughly', 'Within an hour or two'], ['no', 'I don’t know', 'No time recorded']] },
];

export const inr = n => '₹' + n.toLocaleString('en-IN');
export const M = p => `./media/${p}`;
