// Nestword — the word inside the word.
//
// You are given a three-letter seed. Every word you play must be a longer
// real word that contains the current word whole, in order, as consecutive
// letters: ART -> PART -> PARTY -> PARTYING. The old word never leaves; it
// stays underlined inside the new one, and each earlier word becomes a ring
// around it, like tree rings. Ninety seconds, +2s per nest, 10 points per
// new letter plus a growing chain bonus. Greedy long jumps score more but
// can strand you: few words contain PARTYING, while PART can still become
// PARTNER, DEPART or PARTIAL. That tension — grow fast or stay growable —
// is the game.

import { SEEDS, WORDS } from './words.js';

const ROUND_SECONDS = 90;
const NEST_TIME_BONUS = 2;
const HINT_COST = 15;
const MAX_SKIPS = 3;

const el = (id) => document.getElementById(id);
const nestEl = el('nest');
const feedbackEl = el('feedback');
const entryEl = el('entry');
const scoreEl = el('score');
const chainEl = el('chain-count');
const timeEl = el('time');
const timebarEl = el('timebar-fill');
const trailEl = el('trail');
const possiblesEl = el('possibles');
const startBtn = el('start');
const hintBtn = el('hint');
const skipBtn = el('skip');
const skipsEl = el('skips');
const overlayEl = el('overlay');

const state = {
  playing: false,
  chain: [],        // words nested so far this seed, seed first
  bestChain: [],    // longest chain of the round, for the end screen
  score: 0,
  nested: 0,        // total successful nests this round
  skipsLeft: MAX_SKIPS,
  timeLeft: ROUND_SECONDS,
  timer: null,
  lastSeedIndex: -1,
};

const current = () => state.chain[state.chain.length - 1] ?? '';

// A typed word is real if the dictionary has it, or if it is a plain
// inflection of a dictionary word (party -> partying is the game's own
// example, so -ing after dropping a final e has to work).
function isRealWord(word) {
  if (WORDS.has(word)) return true;
  const stems = [];
  if (word.endsWith('ies') && word.length > 4) stems.push(word.slice(0, -3) + 'y');
  if (word.endsWith('ing') && word.length > 5) {
    stems.push(word.slice(0, -3), word.slice(0, -3) + 'e');
    if (word.at(-4) === word.at(-5)) stems.push(word.slice(0, -4));
  }
  if (word.endsWith('ed') && word.length > 4) {
    stems.push(word.slice(0, -2), word.slice(0, -1));
    if (word.at(-3) === word.at(-4)) stems.push(word.slice(0, -3));
  }
  if (word.endsWith('est') && word.length > 5) stems.push(word.slice(0, -3), word.slice(0, -3) + 'e');
  if (word.endsWith('er') && word.length > 4) stems.push(word.slice(0, -2), word.slice(0, -2) + 'e');
  if (word.endsWith('ly') && word.length > 4) stems.push(word.slice(0, -2));
  if (word.endsWith('es') && word.length > 3) stems.push(word.slice(0, -2), word.slice(0, -1));
  if (word.endsWith('s') && word.length > 3) stems.push(word.slice(0, -1));
  return stems.some((stem) => WORDS.has(stem));
}

// Every dictionary word that could legally nest the current word next.
// Shown as a count ("37 words can still grow around PART") so the player
// can feel a corner coming before they paint themselves into it, and used
// by the hint button.
function possibleNests(word) {
  const out = [];
  for (const candidate of WORDS) {
    if (candidate.length > word.length && candidate.includes(word)
        && !state.chain.includes(candidate)) {
      out.push(candidate);
    }
  }
  // Inflections of the current word itself are legal nests too (PARTY ->
  // PARTYING), even though the dictionary stores only the stem.
  if (isRealWord(word)) {
    const inflections = [word + 's', word + 'es', word + 'ed', word + 'ing'];
    if (word.endsWith('e')) inflections.push(word.slice(0, -1) + 'ing');
    for (const candidate of inflections) {
      if (!out.includes(candidate) && !state.chain.includes(candidate)) {
        out.push(candidate);
      }
    }
  }
  return out;
}

function setFeedback(text, kind = '') {
  feedbackEl.textContent = text;
  feedbackEl.className = kind;
}

// Draw the chain as nested rings: the last three earlier words become
// labelled frames around the current word, whose inherited letters are
// underlined so the containment reads at a glance.
function renderNest(pop = false) {
  const word = current();
  const previous = state.chain[state.chain.length - 2];
  let wordHtml;
  if (previous && word.includes(previous)) {
    const at = word.indexOf(previous);
    wordHtml =
      `<span class="fresh">${word.slice(0, at)}</span>` +
      `<span class="inside">${previous}</span>` +
      `<span class="fresh">${word.slice(at + previous.length)}</span>`;
  } else {
    wordHtml = `<span class="inside">${word}</span>`;
  }
  let html =
    `<div><div id="current-word">${wordHtml}</div>` +
    `<div id="seed-note">${state.chain.length <= 1
      ? 'seed word — grow around it'
      : `nest #${state.chain.length - 1} · ${word.length} letters`}</div></div>`;
  const ringWords = state.chain.slice(0, -1).slice(-3).reverse();
  ringWords.forEach((ringWord, i) => {
    html = `<div class="ring depth-${i + 1}">` +
      `<span class="ring-label">${ringWord.toUpperCase()}</span>${html}</div>`;
  });
  nestEl.innerHTML = html;
  if (pop) {
    nestEl.classList.remove('pop');
    void nestEl.offsetWidth; // restart the animation
    nestEl.classList.add('pop');
  }
  trailEl.innerHTML = state.chain
    .map((w, i) => i === state.chain.length - 1
      ? `<span class="last">${w.toUpperCase()}</span>`
      : w.toUpperCase())
    .join('<span class="arrow">⊂</span>');
  const options = state.playing ? possibleNests(word).length : 0;
  possiblesEl.textContent = state.playing
    ? (options > 0
        ? `${options} dictionary word${options === 1 ? '' : 's'} can still grow around ${word.toUpperCase()}.`
        : `Nothing in the dictionary grows around ${word.toUpperCase()} — new seed time!`)
    : '';
}

function renderHud() {
  scoreEl.textContent = state.score;
  chainEl.textContent = Math.max(0, state.chain.length - 1);
  timeEl.textContent = Math.max(0, Math.ceil(state.timeLeft));
  timeEl.parentElement.classList.toggle('urgent', state.playing && state.timeLeft <= 10);
  const pct = Math.max(0, Math.min(100, (state.timeLeft / ROUND_SECONDS) * 100));
  timebarEl.style.width = `${pct}%`;
  timebarEl.classList.toggle('low', state.timeLeft <= 15);
  skipsEl.textContent = state.skipsLeft;
  hintBtn.disabled = !state.playing;
  skipBtn.disabled = !state.playing || state.skipsLeft <= 0;
}

function newSeed() {
  let index;
  do {
    index = Math.floor(Math.random() * SEEDS.length);
  } while (index === state.lastSeedIndex);
  state.lastSeedIndex = index;
  state.chain = [SEEDS[index]];
  entryEl.value = '';
  renderNest(true);
  renderHud();
}

function startRound() {
  state.playing = true;
  state.score = 0;
  state.nested = 0;
  state.skipsLeft = MAX_SKIPS;
  state.bestChain = [];
  state.timeLeft = ROUND_SECONDS;
  overlayEl.hidden = true;
  startBtn.textContent = '↻ Restart round';
  newSeed();
  setFeedback(`Grow ${current().toUpperCase()}: type a longer word that contains it whole.`);
  entryEl.focus();
  clearInterval(state.timer);
  state.timer = setInterval(tick, 200);
}

function tick() {
  state.timeLeft -= 0.2;
  if (state.timeLeft <= 0) {
    state.timeLeft = 0;
    endRound();
  }
  renderHud();
}

function endRound() {
  state.playing = false;
  clearInterval(state.timer);
  if (state.chain.length > state.bestChain.length) state.bestChain = [...state.chain];
  renderHud();
  renderNest();
  const verdict = state.score >= 400 ? 'A mighty oak of a vocabulary!'
    : state.score >= 250 ? 'A sturdy young tree.'
    : state.score >= 120 ? 'A promising sapling.'
    : state.score > 0 ? 'Every oak starts as one nest.'
    : 'The seed never sprouted — try PARTY-sized jumps.';
  el('overlay-title').textContent = `Time! ${state.score} points`;
  el('overlay-body').textContent =
    `${verdict} You nested ${state.nested} word${state.nested === 1 ? '' : 's'} ` +
    `in 90 seconds. Your longest chain:`;
  el('overlay-chain').textContent =
    state.bestChain.map((w) => w.toUpperCase()).join(' ⊂ ') || '—';
  overlayEl.hidden = false;
  el('again').focus();
}

// One guess. The four ways to fail each say exactly why, because readable
// feedback is what teaches the twist: not longer, does not contain the
// current word, already used, or not a word the dictionary knows.
function submitGuess(raw) {
  if (!state.playing) return;
  const guess = raw.trim().toLowerCase();
  const word = current();
  const reject = (message) => {
    setFeedback(message, 'bad');
    nestEl.classList.remove('shake');
    void nestEl.offsetWidth;
    nestEl.classList.add('shake');
    entryEl.select();
  };
  if (!/^[a-z]+$/.test(guess)) {
    reject('Letters only — type one whole word.');
  } else if (guess.length <= word.length) {
    reject(`${guess.toUpperCase()} is not longer than ${word.toUpperCase()}. A nest must grow.`);
  } else if (!guess.includes(word)) {
    reject(`${guess.toUpperCase()} does not contain ${word.toUpperCase()} whole, in order.`);
  } else if (state.chain.includes(guess)) {
    reject(`You already nested ${guess.toUpperCase()} in this chain.`);
  } else if (!isRealWord(guess)) {
    reject(`${guess.toUpperCase()} contains ${word.toUpperCase()}, but my dictionary does not know it. Try another.`);
  } else {
    const newLetters = guess.length - word.length;
    const chainBonus = (state.chain.length - 1) * 5;
    const gained = newLetters * 10 + chainBonus;
    state.score += gained;
    state.nested += 1;
    state.chain.push(guess);
    if (state.chain.length > state.bestChain.length) state.bestChain = [...state.chain];
    state.timeLeft = Math.min(ROUND_SECONDS, state.timeLeft + NEST_TIME_BONUS);
    entryEl.value = '';
    setFeedback(
      `${word.toUpperCase()} is now inside ${guess.toUpperCase()} — +${gained} points, +${NEST_TIME_BONUS}s. Grow it again!`,
      'good',
    );
    renderNest(true);
    renderHud();
    entryEl.focus();
  }
}

function useHint() {
  if (!state.playing) return;
  const options = possibleNests(current())
    .sort((a, b) => a.length - b.length);
  if (options.length === 0) {
    setFeedback(`No hint exists: nothing grows around ${current().toUpperCase()}. Take a new seed.`, 'bad');
    return;
  }
  // Prefer a short, findable nest; show it with vowels hidden so the
  // player still has to do the last bit of wordplay themselves.
  const pick = options[Math.floor(Math.random() * Math.min(6, options.length))];
  state.score = Math.max(0, state.score - HINT_COST);
  const masked = pick.replace(/[aeiou]/g, '·').toUpperCase();
  setFeedback(`Hint (−${HINT_COST}): ${masked} — ${pick.length} letters, vowels hidden.`, '');
  renderHud();
  entryEl.focus();
}

function useSkip() {
  if (!state.playing || state.skipsLeft <= 0) return;
  state.skipsLeft -= 1;
  if (state.chain.length > state.bestChain.length) state.bestChain = [...state.chain];
  newSeed();
  setFeedback(`New seed: ${current().toUpperCase()}. The chain starts again — score kept.`);
  entryEl.focus();
}

el('entry-form').addEventListener('submit', (event) => {
  event.preventDefault();
  submitGuess(entryEl.value);
});
startBtn.addEventListener('click', startRound);
hintBtn.addEventListener('click', useHint);
skipBtn.addEventListener('click', useSkip);
el('again').addEventListener('click', startRound);
document.addEventListener('keydown', (event) => {
  if (!state.playing) return;
  if (event.key === '?') { event.preventDefault(); useHint(); }
  if (event.key === 'Escape') useSkip();
});

// Screenshot states (?shot=start|play|end): deterministic scenes so the
// maker's screenshots always show the same readable game — the how-to
// panel, a chain mid-growth with feedback, and the end-of-round card.
// Normal play never passes a shot parameter and is unaffected.
function shotScene(name) {
  if (name === 'play') {
    state.playing = true;
    state.chain = ['art', 'part', 'party'];
    state.bestChain = [...state.chain];
    state.score = 25;
    state.nested = 2;
    state.skipsLeft = 3;
    state.timeLeft = 63;
    entryEl.value = 'partyi';
    startBtn.textContent = '↻ Restart round';
    setFeedback('PART is now inside PARTY — +15 points, +2s. Grow it again!', 'good');
  } else if (name === 'end') {
    state.playing = false;
    state.chain = ['ear', 'heart', 'hearth'];
    state.bestChain = ['art', 'part', 'party', 'partying'];
    state.score = 265;
    state.nested = 9;
    state.timeLeft = 0;
    entryEl.value = '';
    startBtn.textContent = '↻ Restart round';
    setFeedback('Round over — here is how your words grew.');
    el('overlay-title').textContent = 'Time! 265 points';
    el('overlay-body').textContent =
      'A sturdy young tree. You nested 9 words in 90 seconds. Your longest chain:';
    el('overlay-chain').textContent = 'ART ⊂ PART ⊂ PARTY ⊂ PARTYING';
    overlayEl.hidden = false;
  } else {
    state.chain = ['art'];
    setFeedback('Press Start, then grow the seed word: ART ⊂ PART ⊂ PARTY…');
  }
  renderNest();
  renderHud();
}

const shot = new URLSearchParams(location.search).get('shot');
if (shot) {
  shotScene(shot);
} else {
  state.chain = ['art'];
  renderNest();
  renderHud();
}
