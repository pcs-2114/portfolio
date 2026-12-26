const menu = document.querySelector('button.menu');
const header = document.querySelector('header');
const setMenu = open => menu.setAttribute('aria-expanded', String(open));
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false);
});
header.addEventListener('focusout', event => {
  if (!header.contains(event.relatedTarget) && event.relatedTarget) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});

const skyControl = document.querySelector('.sky-motion');
if (skyControl) {
  const hero = document.getElementById('about');
  skyControl.hidden = false;
  skyControl.title = skyControl.getAttribute('aria-label');
  skyControl.addEventListener('click', () => {
    const paused = hero.classList.toggle('paused');
    skyControl.title = paused ? 'Resume snowfall and aurora' : 'Pause snowfall and aurora';
    skyControl.setAttribute('aria-label', skyControl.title);
  });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      hero.classList.toggle('offscreen', !entry.isIntersecting);
    });
    observer.observe(hero);
  }
}

// Keep panels in the document so switching demos preserves their controls.
for (const group of document.querySelectorAll('[data-switcher]')) {
  const controls = group.querySelector('[role="group"]');
  const buttons = controls.querySelectorAll('button');
  function select(id) {
    for (const button of buttons) {
      const panel = document.getElementById(button.getAttribute('aria-controls'));
      panel.hidden = panel.id !== id;
      button.setAttribute('aria-pressed', String(!panel.hidden));
    }
  }
  buttons.forEach(button => {
    button.addEventListener('click', () => select(button.getAttribute('aria-controls')));
  });
  select(group.dataset.switcher);
  controls.hidden = false;
}

const tickets = document.getElementById('tickets');
if (tickets) {
  const check = tickets.querySelector('#check-ids');
  const add = tickets.querySelector('#duplicate');
  const reset = tickets.querySelector('#reset');
  const flow = tickets.querySelector('.flow');
  const status = tickets.querySelector('.ticket-status');
  const initial = ['T1','T2','T3','T4','T5','T6','T7','T8'];
  let rows = initial.slice();
  let checking = false;

  function countTickets() {
    const unique = new Set(rows).size;
    const total = checking ? unique : rows.length;
    const removed = rows.length - total;
    const copies = rows.length - unique;
    const counts = [rows.length, removed, total];
    flow.querySelectorAll('strong').forEach((value, index) => {
      value.textContent = counts[index];
    });
    const reason = !copies ? 'All ticket IDs are unique.'
      : checking ? 'Repeated IDs filtered out.'
      : 'Ticket T3 appears ' + (copies + 1) + ' times. Overcount by ' + copies + '.';
    status.textContent = total + ' tickets reported. ' + reason;
    status.classList.toggle('warning', total !== unique);
    check.setAttribute('aria-checked', String(checking));
    reset.disabled = !copies && !checking;
  }

  function run() {
    countTickets();
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      flow.querySelectorAll('i b').forEach((dot,index) => {
        dot.getAnimations().forEach(animation => animation.cancel());
        dot.animate([{left:'0%',opacity:0},{opacity:1,offset:.3},{left:'100%',opacity:0}],
          {duration:550, delay:index * 430});
      });
    }
  }
  check.onclick = () => { checking = !checking; run(); };
  add.onclick = () => { rows.push('T3'); run(); };
  reset.onclick = () => { rows = initial.slice(); checking = false; countTickets(); };
  countTickets();
}

// These small examples operate entirely on illustrative inputs.
const apps = document.querySelector('#apps');
if (apps) {
  const listings = {
    Games: [[0, 4.2], [0, 4.7], [1, 4.1], [0, 3.8], [1, 4.8]],
    Education: [[1, 4.9], [0, 4.1], [0, 3.6], [1, 3.9]],
    Productivity: [[0, 4.6], [1, 4.3], [0, 3.7]]
  };
  const fields = apps.querySelector('form');
  function countApps() {
    const {price, rating} = fields.elements;
    const counts = Object.entries(listings).map(([genre, rows]) => {
      const count = rows.filter(([paid, stars]) =>
        (!price.selectedIndex || price.selectedIndex === paid + 1) && stars > Number(rating.value)
      ).length;
      return `<div class="data-row"><strong>${genre}</strong><meter min="0" max="5" value="${count}" aria-label="${genre}"></meter>${count}</div>`;
    });
    document.getElementById('app-counts').innerHTML = counts.join('');
  }
  fields.addEventListener('change', countApps);
  countApps();
}

const scanner = document.querySelector('#scanner');
if (scanner) {
  const jobs = [
    ['Canyon Labs', ['Python','Azure','SQL']],
    ['Mesa Studio', ['AWS','Python']],
    ['Juniper Data', ['SQL','AWS']]
  ];
  function rankJobs() {
    const keys = [...scanner.querySelectorAll('input:checked')].map(input => input.value);
    const results = document.getElementById('matches');
    if (!keys.length) {
      results.textContent = 'Select one or more skills to compare the listings.';
      return;
    }
    const ranked = jobs.map(([name, skills]) => {
      const hits = keys.filter(key => skills.includes(key));
      return {name, skills, score: 75 + 25 * hits.length / keys.length};
    }).sort((a,b) => b.score - a.score);
    results.innerHTML = ranked.map(({name, skills, score}) =>
      `<div class="data-row"><div><strong>${name}</strong><br>${skills.join(' · ')}</div><strong>${+score.toFixed(1)} / 100</strong></div>`
    ).join('');
  }
  scanner.addEventListener('change', rankJobs);
  rankJobs();
}

const agents = document.querySelector('#agents');
if (agents) {
  const steps = [
    ['Architecture', 'The validator should use the standard library and give callers a predictable error code for each invalid address.'],
    ['Planning', 'Ticket T-1 asks for a single module to handle empty input, missing @ signs and other malformed addresses.'],
    ['Testing', 'The QA fixture supplies test cases, including empty strings and strings containing only spaces.'],
    ['Development', 'The developer fixture supplies the validator, including a length limit of 254 characters.'],
    ['Code review', 'The review approves the implementation and notes that the length check takes priority over the missing @ check.'],
    ['License review', 'The final fixture reports no third-party dependencies. This is where the example ends.']
  ];
  let index = 0;
  const previous = document.getElementById('previous');
  const next = document.getElementById('next');
  function renderStep() {
    const [stage, description] = steps[index];
    agents.querySelector('.step').innerHTML = `<strong>${index+1} / ${steps.length} · ${stage}</strong><p>${description}</p>`;
    previous.disabled = index === 0;
    next.textContent = index === steps.length - 1 ? 'Replay' : 'Next step';
  }
  next.onclick = () => { index = (index + 1) % steps.length; renderStep(); };
  previous.onclick = () => { index--; renderStep(); };
  renderStep();
}

const pause = document.querySelector('#pause');
if (pause) {
  function listen() {
    const seconds = Number(pause.value);
    const state = seconds >= 1.2 ? 'Recording ends' : 'Still listening';
    document.querySelector('output').value = `${seconds.toFixed(1)} s · ${state}`;
  }
  pause.addEventListener('input', listen);
  listen();
}
