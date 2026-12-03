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

const pfpMap = {
  CosmicOtter90: '../icons/pfps/SeaOtter.jpg',
  CrispyToast71: '../icons/pfps/toast.jpg',
  FrostPanda18: '../icons/pfps/pandasPFP.png',
  LunarViper99: '../icons/pfps/viper.jpg',
  SilentCactus27: '../icons/pfps/cactus.png',
  VelvetFalcon63: '../icons/pfps/falcon.jpg'
};

function syncDropdownOptions() {
  const user1Val = document.getElementById('user1').value;
  const user2Val = document.getElementById('user2').value;

  Array.from(document.getElementById('user1').options).forEach(opt => {
    if (opt.value) opt.disabled = opt.value === user2Val;
  });

  Array.from(document.getElementById('user2').options).forEach(opt => {
    if (opt.value) opt.disabled = opt.value === user1Val;
  });
}

function changePFP(userNumber) {
  const username = document.getElementById('user' + userNumber).value;
  const frame = document.getElementById('pfpFrame' + userNumber);
  const profilePicture = document.getElementById('pfp' + userNumber);
  const caption = document.getElementById('labelUser' + userNumber);

  if (pfpMap[username]) {
    profilePicture.onerror = () => {
      if (profilePicture.src.includes('/icons/')) {
        profilePicture.src = pfpMap[username].replace('../icons/', '../Icons/');
      }
    };
    profilePicture.src = pfpMap[username];
    frame.classList.add('has-pfp');
  } else {
    profilePicture.onerror = null;
    profilePicture.removeAttribute('src');
    frame.classList.remove('has-pfp');
  }

  caption.textContent = username || `Friend ${userNumber}`;
}

function handleUserChange(userNumber) {
  const selectEl = document.getElementById('user' + userNumber);
  selectEl.setCustomValidity('');
  syncDropdownOptions();
  changePFP(userNumber);
}

function resetSuggestForm() {
  const select1 = document.getElementById('user1');
  const select2 = document.getElementById('user2');

  select1.selectedIndex = 0;
  select2.selectedIndex = 0;
  select1.setCustomValidity('');
  select2.setCustomValidity('');

  syncDropdownOptions();
  changePFP(1);
  changePFP(2);
}

function suggestConfirmation() {
  document.getElementById('suggestConfirm').classList.toggle('show');
  document.getElementById('blurBackground').classList.toggle('show');
}

function submitFeedbackToggle() {
  document.getElementById('suggestFeedback').classList.toggle('show');
  document.getElementById('blurBackground').classList.toggle('show');
}

function confirmSuggestion() {
  document.getElementById('suggestConfirm').classList.remove('show');
  document.getElementById('suggestFeedback').classList.add('show');
  document.getElementById('blurBackground').classList.add('show');
  resetSuggestForm();
}

function closeAllPopups() {
  document.getElementById('suggestConfirm').classList.remove('show');
  document.getElementById('suggestFeedback').classList.remove('show');
  document.getElementById('blurBackground').classList.remove('show');
}

function editConfirmationText() {
  const firstUsername = document.getElementById('user1');
  const secondUsername = document.getElementById('user2');
  const confirmUser1 = document.getElementById('username1');
  const confirmUser2 = document.getElementById('username2');

  if (firstUsername.value === '') {
    firstUsername.setCustomValidity('Please select a user to suggest.');
    firstUsername.reportValidity();
  } else if (secondUsername.value === '') {
    secondUsername.setCustomValidity('Please select a user to suggest.');
    secondUsername.reportValidity();
  } else {
    firstUsername.setCustomValidity('');
    secondUsername.setCustomValidity('');

    confirmUser1.textContent = firstUsername.value;
    confirmUser2.textContent = secondUsername.value;
    suggestConfirmation();
  }
}