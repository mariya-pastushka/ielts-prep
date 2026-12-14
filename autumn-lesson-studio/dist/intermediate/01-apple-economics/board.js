const appleSlug = 'apple-economics-trial';
const appleAssets = 'intermediate/01-apple-economics/';
const appleNav = ['Start', 'Reading', 'Listening', 'Speaking', 'Writing'];

const appleReading = [
  ['Apple can still earn money from a customer between device upgrades.', 0, 'A says that a customer may keep paying for storage or music between upgrades.'],
  ['Switching costs refer only to money customers pay.', 1, 'B includes the time and effort of moving files, replacing apps and learning unfamiliar settings.'],
  ['Most Apple customers use more than one Apple device.', 2, 'B describes what happens when devices work together. It gives no proportion of customers with multiple devices.'],
  ['According to C, all Services revenue comes from subscriptions.', 1, 'C also names advertising and fees linked to the App Store.'],
  ['What is the main purpose of the passage?', 1, 'A–B explain how devices and services support each other. C explains what Services revenue alone can tell us.', ['To argue that services will soon replace device sales', 'To explain why the link between devices and services matters and how to read the revenue figure', 'To compare the prices of competing subscription services']]
];

const appleListening = [
  ['What is the speaker’s main point?', 1, 'The speaker explains how staying with a service can bring in revenue between upgrades, while hardware still introduces customers to services.', ['New phone sales matter more than any other measure', 'Services can earn money between device sales, but lasting use matters', 'People who keep older phones usually stop using paid services']],
  ['What took up the first customer’s free storage space?', 'photos', 'Years of photos had filled up the free space.'],
  ['What does the second customer do?', 2, 'They cancel before the first payment.', ['Pays for one month and then cancels', 'Keeps the trial active after the paid period starts', 'Cancels the trial without paying for the service']],
  ['Which figure would the speaker pay most attention to?', 0, 'The speaker would look at how many customers keep paying after a trial ends.', ['The number of trial users who continue paying', 'The number of people who take up a free offer', 'The number of customers who wait an extra year to upgrade']]
];

function appleQuiz(skill, questions) {
  return `<form class="quiz apple-quiz" data-apple-quiz="${skill}">
    ${questions.map(([question, answer, , choices], i) => {
      const name = `apple-${skill}-${i + 1}`;
      const options = choices ?? ['True', 'False', 'Not Given'];
      const control = typeof answer === 'string'
        ? `<input type="text" name="${name}" aria-label="Answer to question ${i + 1}" placeholder="One word" autocomplete="off" spellcheck="false" required>`
        : `<div class="choices ${choices ? '' : 'apple-tfng'}">${options.map((option, j) => `<label><input type="radio" name="${name}" value="${j}" required> ${option}</label>`).join('')}</div>`;
      return `<fieldset class="question"><legend>${i + 1}. ${question}</legend>${control}<p class="feedback" hidden></p></fieldset>`;
    }).join('')}
    <div class="quiz-actions"><button class="small-btn apple-button" type="submit">Check answers</button><button class="small-btn" type="reset">Try again</button><output class="quiz-score" aria-live="polite"></output></div>
  </form>`;
}

const appleContents = [
  `<p class="apple-kicker">IELTS trial lesson · 30 min</p>
  <h2>The economics<br>of <em>Apple</em></h2>
  <img class="apple-hero-photo" src="${appleAssets}cover.webp" alt="Smartphone, wireless earbuds and a green apple on an olive desk" width="1200" height="800" draggable="false">
  <div class="apple-callout"><h3>Start here · 2 min</h3><p>When you buy a phone, what might you still pay for a year later? Think of one example and explain why you would keep paying for it.</p></div>
  <div class="apple-route" aria-label="Jump to a skill">${appleNav.slice(1).map((skill, i) => `<button class="small-btn" type="button" data-jump="apple-${skill.toLowerCase()}">${skill} · ${[6, 6, 7, 8][i]} min</button>`).join('')}</div>`,

  `<p class="apple-kicker">Reading · 6 min</p><h2>Beyond the <em>device</em></h2>
  <p class="lead">Read the passage. For questions 1–4, choose <b>True</b>, <b>False</b> or <b>Not Given</b>. In question 5, choose the best answer. Be ready to point to your evidence.</p>
  <div class="apple-passage" aria-label="Reading passage">
    <p><b>A</b> Buying a new phone can be the start of a longer business relationship. Someone who keeps an iPhone for several years may still pay for extra online storage or a music subscription. This gives Apple a way to earn money between upgrades. Devices themselves also give people a reason to try those services. The two sources of revenue can therefore support each other.</p>
    <p><b>B</b> The connection becomes more valuable when products work together. Photos taken on a phone can be available on a customer’s other devices with little effort. Changing brands may then involve moving files, replacing apps and learning unfamiliar settings. Economists call the effort, time and expense of changing providers <em>switching costs</em>. Some buyers happily accept those costs if a rival offers a better price or a feature they want.</p>
    <p><b>C</b> Apple’s Services category includes subscriptions alongside other activities, such as advertising and fees tied to the App Store. If Services revenue rises, that figure alone tells us little about how many subscribers Apple gained. To understand whether customers value a particular service enough to stay, an analyst would need a breakdown of where the revenue came from and data on how long customers kept using it.</p>
  </div>
  ${appleQuiz('reading', appleReading)}`,

  `<p class="apple-kicker">Listening · 6 min</p><h2>After the <em>sale</em></h2>
  <div class="apple-callout"><p><b>First listen.</b> Answer question 1. <b>Second listen.</b> Complete questions 2–4 and check your first answer. Write <b>ONE WORD ONLY</b> for question 2.</p></div>
  <audio class="apple-audio" controls preload="metadata" aria-label="After the sale"><source src="${appleAssets}after-the-sale.mp3" type="audio/mpeg"></audio>
  <a class="apple-audio-link" href="${appleAssets}after-the-sale.mp3" download>Download MP3</a>
  ${appleQuiz('listening', appleListening)}
  <details class="answer-key" data-apple-transcript hidden><summary>Transcript</summary>${appleListeningScript.map(paragraph => `<p>${paragraph}</p>`).join('')}</details>`,

  `<p class="apple-kicker">Speaking · 7 min</p><h2>Worth paying <em>for?</em></h2>
  <h3>Part 1 · Short answers</h3><ul><li>How often do you replace your phone? What usually makes you replace it?</li><li>Which paid digital service, if any, do you use regularly?</li></ul>
  <div class="apple-callout"><h3>Part 2 · Long turn</h3><p>Describe a product or digital service that you think is worth paying for.</p><ul><li>What is it, and who is it useful for?</li><li>What do you get for the price?</li><li>What other option could you choose?</li></ul><p>Explain why you would keep paying for it or what would make you switch. Take <b>1 minute</b> to prepare and speak for <b>1–2 minutes</b>.</p></div>
  <div class="apple-timers"><button class="small-btn" type="button" data-apple-timer="60">Start 1 min prep</button><button class="small-btn" type="button" data-apple-timer="120">Start 2 min speaking</button><output class="apple-time" aria-live="off"></output><span class="apple-timer-status" role="status"></span></div>
  <h3>Part 3 · Follow-up</h3><ul><li>When does a subscription give customers better value than a one-off purchase?</li><li>When does making products work together improve the experience, and when does it limit choice?</li></ul>
  <details class="answer-key"><summary>Language if you need it</summary><p>justify the cost · a one-off purchase · value for money · switching costs · It depends on whether… · One trade-off is…</p></details>`,

  `<p class="apple-kicker">Writing · 8 min</p><h2>Read the <em>numbers</em></h2>
  <p class="lead"><b>Academic Task 1 mini-task.</b> Write <b>70–90 words</b> summarising the table. Include an overall comparison and support it with figures. Allow one minute to plan, six to write and one to check.</p>
  <table class="apple-table">
    <caption>Apple’s net sales by category (US$ billions)</caption>
    <thead><tr><th scope="col">Category</th><th scope="col">FY 2024</th><th scope="col">FY 2025</th></tr></thead>
    <tbody><tr><th scope="row">Products</th><td>294.9</td><td>307.0</td></tr><tr><th scope="row">Services</th><td>96.2</td><td>109.2</td></tr></tbody>
  </table>
  <p class="apple-source"><a href="https://s2.q4cdn.com/470004039/files/doc_financials/2025/ar/_10-K-2025-As-Filed.pdf#page=32" target="_blank" rel="noopener noreferrer">Apple Inc. · 2025 Form 10-K · p. 29</a> · Figures rounded to one decimal place.</p>
  <label class="apple-draft-label" for="apple-draft">Your summary</label>
  <textarea class="writing-box apple-draft" id="apple-draft" lang="en" spellcheck="true"></textarea>
  <div class="word-counter"><output data-apple-word-count for="apple-draft" aria-live="polite">0 words</output><span>Target · 70–90 words</span></div>
  <div class="checklist"><label><input type="checkbox"> I wrote an overview and made a comparison.</label><label><input type="checkbox"> I checked the years, units and figures.</label><label><input type="checkbox"> I used precise language for changes.</label></div>
  <details class="answer-key"><summary>Model summary · open after writing</summary><p>The table compares Apple’s net sales from products and services in the 2024 and 2025 fiscal years. Overall, products remained the larger source of revenue, while services grew faster. Product sales increased from $294.9 billion to $307.0 billion, a rise of about $12.1 billion. Services climbed from $96.2 billion to $109.2 billion, an increase of $13.0 billion. Despite this faster growth, services still generated just over one-third as much revenue as products in 2025.</p></details>
  <p class="apple-exit"><b>Final minute.</b> Name one thing you did well and one skill you would like to practise next.</p>`
];

const appleCompact = matchMedia('(max-width: 760px)');
const appleSecondRow = compact => compact ? 3300 : 1750;
const applePositions = [[90, 90], [940, 90], [1790, 90], [90, appleSecondRow(appleCompact.matches)], [940, appleSecondRow(appleCompact.matches)]];
const appleZones = appleNav.map((title, i) => ({
  id: `apple-${title.toLowerCase()}`,
  title,
  x: applePositions[i][0],
  y: applePositions[i][1],
  cls: `fashion-frame apple-frame${i === 0 ? ' apple-start' : ''}`,
  content: `<div lang="en">${appleContents[i]}</div>`
}));

function setupAppleBoard(root) {
  const audio = root.querySelector('audio');
  const transcript = root.querySelector('[data-apple-transcript]');
  const draft = root.querySelector('#apple-draft');
  const count = root.querySelector('[data-apple-word-count]');
  const clock = root.querySelector('.apple-time');
  const timerStatus = root.querySelector('.apple-timer-status');
  let interval;

  function stopTimer() {
    clearInterval(interval);
    clock.textContent = '';
    timerStatus.textContent = '';
  }

  for (const [skill, questions] of [['reading', appleReading], ['listening', appleListening]]) {
    const form = root.querySelector(`[data-apple-quiz="${skill}"]`);
    const fields = [...form.querySelectorAll('fieldset')];
    const score = form.querySelector('output');
    form.addEventListener('submit', event => {
      event.preventDefault();
      const data = new FormData(form);
      let correctCount = 0;
      questions.forEach(([, answer, explanation], i) => {
        const field = fields[i];
        const value = String(data.get(`apple-${skill}-${i + 1}`) ?? '').trim().toLowerCase();
        const correct = String(answer) === value;
        const feedback = field.querySelector('.feedback');
        correctCount += Number(correct);
        field.classList.toggle('correct', correct);
        field.classList.toggle('incorrect', !correct);
        feedback.textContent = `${correct ? 'Correct.' : 'Review this one.'} ${explanation}`;
        feedback.hidden = false;
      });
      score.textContent = `${correctCount} / ${questions.length}`;
      if (skill === 'listening') transcript.hidden = false;
    });
    form.addEventListener('reset', () => {
      for (const field of fields) {
        field.classList.remove('correct', 'incorrect');
        field.querySelector('.feedback').hidden = true;
      }
      score.textContent = '';
      if (skill === 'listening') {
        transcript.open = false;
        transcript.hidden = true;
      }
    });
  }

  for (const control of root.querySelectorAll('[data-apple-timer]')) {
    control.addEventListener('click', () => {
      stopTimer();
      const duration = Number(control.dataset.appleTimer);
      const deadline = Date.now() + duration * 1000;
      const update = () => {
        const remaining = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
        clock.textContent = `${Math.floor(remaining / 60)}:${String(remaining % 60).padStart(2, '0')}`;
        if (remaining === 0) {
          clearInterval(interval);
          timerStatus.textContent = 'Time’s up.';
        }
      };
      update();
      interval = setInterval(update, 200);
    });
  }

  draft.addEventListener('input', () => {
    const words = draft.value.trim().split(/\s+/).filter(Boolean).length;
    count.textContent = `${words} ${words === 1 ? 'word' : 'words'}`;
  });

  return {
    stop() {
      audio.pause();
      stopTimer();
    },
    reset() {
      this.stop();
      if (audio.readyState) audio.currentTime = 0;
      root.querySelectorAll('form').forEach(form => form.reset());
      root.querySelectorAll('details').forEach(details => { details.open = false; });
      root.querySelectorAll('.checklist input').forEach(box => { box.checked = false; });
      draft.value = '';
      count.textContent = '0 words';
    }
  };
}
