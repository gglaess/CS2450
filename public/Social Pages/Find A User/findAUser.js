const lenis = new Lenis({
  autoRaf: true,
  lerp: 0.08,
  smoothWheel: true,
  wheelMultiplier: 1.05
});

function updateHeaderSwap(scrollY = window.scrollY) {
  document.body.classList.toggle('scrolled', scrollY > 75);
}

lenis.on('scroll', ({ scroll }) => updateHeaderSwap(scroll));
window.addEventListener('resize', () => updateHeaderSwap(window.scrollY));
updateHeaderSwap(window.scrollY);

const placeholderUsers = [
  { name: 'FrostPanda18', traits: ['Competitive', 'Talkative', 'Energetic'] },
  { name: 'SilentCactus27', traits: ['Casual', 'Quiet', 'Calm'] },
  { name: 'LunarViper99', traits: ['Competitive', 'Quiet', 'Calm'] },
  { name: 'CrispyToast71', traits: ['Casual', 'Talkative', 'Energetic'] },
  { name: 'VelvetFalcon63', traits: ['Competitive', 'Talkative', 'Calm'] }
];

function filterShow() {
  document.getElementById('filter').classList.remove('hidden');
  document.getElementById('matchmake').classList.add('hidden');
  document.getElementById('filterChoice').classList.add('active');
  document.getElementById('matchmakeChoice').classList.remove('active');
}

function matchmakeShow() {
  document.getElementById('matchmake').classList.remove('hidden');
  document.getElementById('filter').classList.add('hidden');
  document.getElementById('matchmakeChoice').classList.add('active');
  document.getElementById('filterChoice').classList.remove('active');
}

function toggleTrait(btn) {
  btn.classList.toggle('selected');
  const count = document.querySelectorAll('.trait-btn.selected').length;
  document.getElementById('selectedTraitCount').textContent = `${count} selected`;
}

function renderUserRow(user) {
  return `
    <div class="user-result-row">
      <div class="user-result-info">
        <span class="user-result-name">${user.name}</span>
        <span class="user-result-traits">${user.traits.join(' • ')}</span>
      </div>
      <button type="button" class="add-mini-btn" onclick="this.textContent='Sent'; this.classList.add('sent'); this.disabled=true;">Add Friend</button>
    </div>
  `;
}

function runFilteredSearch() {
  const selected = Array.from(document.querySelectorAll('.trait-btn.selected')).map(b => b.textContent.trim());
  const matches = selected.length
    ? placeholderUsers.filter(u => selected.some(t => u.traits.includes(t)))
    : placeholderUsers;

  document.getElementById('filterResults').innerHTML = matches.map(renderUserRow).join('');
}

let matchTimer = null;

function loadGifShow() {
  const loader = document.getElementById('loadingGif');
  const resultBox = document.getElementById('matchResult');

  resultBox.innerHTML = '';
  loader.classList.remove('hideImg');

  clearTimeout(matchTimer);
  matchTimer = setTimeout(() => {
    loader.classList.add('hideImg');
    const pick = placeholderUsers[Math.floor(Math.random() * placeholderUsers.length)];
    resultBox.innerHTML = renderUserRow(pick);
  }, 1100);
}