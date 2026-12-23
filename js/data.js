/* Everything the game shows. Edit this file to change cities, products or questions.
   Doctors and scores are made up. Questions are samples and are NOT medically reviewed. */
window.SAFAR = {
  seconds: 20,

  /* shown on right answers: the first one for the first right answer, and so on */
  cheers: ['Chai-five!', 'Perfect brew!', 'Well poured!', 'Spot on!', 'Tea-rrific!', 'Smooth sip!', 'Top of the pot!'],

  /* mid / foam: colour of the chai in a glass. brew: top colour, bottom colour, foam and toppings on the question screen. */
  cities: [
    { id: 'karachi', name: 'Karachi', chai: 'Doodh patti', mid: '#cf7634', foam: '#f5d3a8', brew: ['#d98d4c', '#b8652c', '#f5d3a8', 'none'], playable: true, night: true },
    { id: 'mohenjodaro', name: 'Mohenjo-daro', chai: 'Elaichi chai', mid: '#d89a5e', foam: '#f9e3c2' },
    { id: 'quetta', name: 'Quetta', chai: 'Karak chai', mid: '#a8521e', foam: '#e8b98a' },
    { id: 'multan', name: 'Multan', chai: 'Gur chai', mid: '#b9711f', foam: '#efcf98' },
    { id: 'lahore', name: 'Lahore', chai: 'Zafrani chai', mid: '#f0a02c', foam: '#fff0cf', brew: ['#f8bb4e', '#e98f1c', '#fff0cf', 'saffron'], playable: true },
    { id: 'islamabad', name: 'Islamabad', chai: 'Adrak chai', mid: '#c98a4b', foam: '#f3dcb8' },
    { id: 'peshawar', name: 'Peshawar', chai: 'Qehwa', mid: '#c9b23c', foam: '#ece3a0', brew: ['#dfcb52', '#b0981f', '#f6efb4', 'elaichi'], playable: true },
    { id: 'swat', name: 'Swat', chai: 'Dalchini chai', mid: '#b5562c', foam: '#eec29c' },
    { id: 'kashmir', name: 'Muzaffarabad', chai: 'Kashmiri chai', proper: true, mid: '#f0829b', foam: '#ffe3e6', brew: ['#f79bb0', '#e8698a', '#ffe9ea', 'pista'], playable: true },
    { id: 'hunza', name: 'Hunza', chai: 'Tumuru tea', mid: '#a9b84a', foam: '#e3ebae' },
    { id: 'skardu', name: 'Skardu', chai: 'Butter tea', mid: '#f2d58c', foam: '#fff6dc' },
    { id: 'k2', name: 'K2', chai: 'Summit special', mid: '#8a3b1c', foam: '#ffffff' }
  ],

  products: {
    getofin: { name: 'Getofin', generic: 'ceftriaxone' },
    leflox: { name: 'Leflox', generic: 'levofloxacin' },
    claritek: { name: 'Claritek', generic: 'clarithromycin' }
  },

  /* Demo codes. In the real quiz these come from Getz's own doctor list. */
  doctors: {
    'PK-20417': { city: 'Lahore', products: ['getofin', 'leflox'] },
    'PK-10255': { city: 'Karachi', products: ['claritek'] },
    'PK-30861': { city: 'Peshawar', products: ['getofin', 'leflox', 'claritek'] }
  },
  demoCode: 'PK-20417',

  /* The first answer is always the right one. The app shuffles them. */
  questions: {
    getofin: [
      { q: "Which of these is Getz Pharma's ceftriaxone?", a: ['Getofin', 'Leflox', 'Claritek', 'Cipesta XR'] },
      { q: 'Ceftriaxone belongs to which group?', a: ['Third-generation cephalosporin', 'Macrolide', 'Fluoroquinolone', 'Aminoglycoside'] },
      { q: 'How is Getofin given?', a: ['By injection', 'As a tablet', 'As a syrup', 'As an inhaler'] },
      { c: 'An adult in hospital needs an injectable third-generation cephalosporin.', q: 'Which would you prescribe?', a: ['Getofin', 'Leflox', 'Claritek', 'None of these'] },
      { q: 'How does ceftriaxone act on bacteria?', a: ['Blocks cell wall synthesis', 'Blocks protein synthesis', 'Blocks DNA gyrase', 'Blocks folate synthesis'] },
      { q: 'Its long half-life means ceftriaxone is usually given...', a: ['Once a day', 'Every 2 hours', 'Every 4 hours', 'Once a week'] },
      { c: 'A newborn on ceftriaxone also needs an IV solution.', q: 'Which one must not be given with it?', a: ['One containing calcium', 'Normal saline', '5% dextrose', 'Sterile water'] }
    ],
    leflox: [
      { q: "Which of these is Getz Pharma's levofloxacin?", a: ['Leflox', 'Getofin', 'Claritek', 'Cipesta XR'] },
      { q: 'Levofloxacin belongs to which group?', a: ['Fluoroquinolone', 'Macrolide', 'Cephalosporin', 'Penicillin'] },
      { q: 'How does levofloxacin act on bacteria?', a: ['Blocks DNA gyrase', 'Blocks cell wall synthesis', 'Blocks protein synthesis', 'Blocks folate synthesis'] },
      { c: 'A patient taking Leflox also uses a magnesium antacid.', q: 'What would you advise?', a: ['Take them 2 hours apart', 'Take them together', 'Double the Leflox dose', 'Stop both medicines'] },
      { q: 'Fluoroquinolones carry a warning about which problem?', a: ['Tendon rupture', 'Hair loss', 'Tooth decay', 'Cataract'] },
      { q: 'Levofloxacin leaves the body mainly through the...', a: ['Kidneys', 'Lungs', 'Skin', 'Bile'] },
      { c: 'A patient already takes a medicine that prolongs the QT interval.', q: 'Before choosing levofloxacin, you should...', a: ['Weigh the added QT risk', 'Double the dose', 'Give it with milk', 'Do nothing extra'] }
    ],
    claritek: [
      { q: "Which of these is Getz Pharma's clarithromycin?", a: ['Claritek', 'Getofin', 'Leflox', 'Cipesta XR'] },
      { q: 'Clarithromycin belongs to which group?', a: ['Macrolide', 'Cephalosporin', 'Fluoroquinolone', 'Aminoglycoside'] },
      { q: 'Clarithromycin blocks protein synthesis at which site?', a: ['50S ribosomal subunit', '30S ribosomal subunit', 'DNA gyrase', 'Cell wall'] },
      { q: 'Clarithromycin is part of triple therapy against...', a: ['Helicobacter pylori', 'Salmonella Typhi', 'Vibrio cholerae', 'Plasmodium vivax'] },
      { q: 'What does XL mean in Claritek XL?', a: ['Extended release', 'Extra large', 'For injection', 'For children'] },
      { c: 'A patient on simvastatin needs clarithromycin.', q: 'What is the main concern?', a: ['Muscle damage', 'Hearing loss', 'Kidney stones', 'Low blood sugar'] },
      { q: 'How should Claritek XL tablets be taken?', a: ['Whole, with food', 'Crushed in water', 'Chewed at bedtime', 'Under the tongue'] }
    ]
  }
};

/* Made-up players for the leaderboard: the same list every time. */
(function (S) {
  var first = ['Ayesha', 'Bilal', 'Sana', 'Omar', 'Hina', 'Kamran', 'Nadia', 'Usman', 'Farah', 'Imran', 'Zainab', 'Tariq', 'Mariam', 'Faisal', 'Rabia', 'Hamza', 'Saima', 'Adnan', 'Amna', 'Waqas'];
  var last = ['Khan', 'Ahmed', 'Tariq', 'Farooq', 'Raza', 'Ali', 'Iqbal', 'Shah', 'Malik', 'Butt', 'Qureshi', 'Baloch', 'Afridi', 'Siddiqui', 'Chaudhry'];
  var towns = ['Karachi', 'Lahore', 'Islamabad', 'Multan', 'Peshawar', 'Quetta', 'Faisalabad', 'Hyderabad', 'Sialkot', 'Gilgit', 'Muzaffarabad', 'Swat'];
  var keys = Object.keys(S.products), seed = 20417;
  function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
  var fixed = [['Ayesha Khan', 'Karachi', 'getofin', 7, 58.2], ['Bilal Ahmed', 'Lahore', 'claritek', 7, 66.4], ['Sana Tariq', 'Islamabad', 'leflox', 7, 72.1], ['Omar Farooq', 'Multan', 'getofin', 7, 81.3], ['Hina Raza', 'Peshawar', 'leflox', 6, 55.6], ['Kamran Ali', 'Quetta', 'getofin', 6, 62.8], ['Nadia Iqbal', 'Faisalabad', 'claritek', 6, 69.5]];
  var used = {};
  S.players = fixed.map(function (p) { used[p[0]] = 1; return { name: 'Dr. ' + p[0], city: p[1], product: p[2], score: p[3], time: p[4] }; });
  while (S.players.length < 90) {
    var n = first[rnd() * first.length | 0] + ' ' + last[rnd() * last.length | 0];
    if (used[n]) continue;
    used[n] = 1;
    var score = [6, 5, 5, 5, 4, 4, 4, 3, 3, 2][rnd() * 10 | 0];
    S.players.push({ name: 'Dr. ' + n, city: towns[rnd() * towns.length | 0], product: keys[rnd() * 3 | 0], score: score, time: Math.round((70 + rnd() * 62) * 10) / 10 });
  }
})(window.SAFAR);
