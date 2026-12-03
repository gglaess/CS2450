// Scroll HUD Toggle (Dependency-free)
function updateHeaderSwap(scrollY = window.scrollY) {
  document.body.classList.toggle('scrolled', scrollY > 75);
}

window.addEventListener('scroll', () => updateHeaderSwap(window.scrollY), { passive: true });
window.addEventListener('resize', () => updateHeaderSwap(window.scrollY));
updateHeaderSwap(window.scrollY);

// Master User Directory (Recent Users + Friends List)
const USER_PROFILES = {
  // Recent Users
  RogueTurnip12: {
    pfp: 'pfps/turnippfp.png',
    friends: 10,
    followers: 100,
    isFriend: false
  },
  SwiftBadger42: {
    pfp: 'pfps/badger.webp',
    friends: 16,
    followers: 74,
    isFriend: false
  },

  // Friends List
  CosmicOtter90: {
    pfp: 'pfps/SeaOtter.jpg',
    friends: 15,
    followers: 20,
    isFriend: true
  },
  CrispyToast71: {
    pfp: 'pfps/toast.jpg',
    friends: 11,
    followers: 5,
    isFriend: true
  },
  FrostPanda18: {
    pfp: 'pfps/pandasPFP.png',
    friends: 5,
    followers: 20,
    isFriend: true
  },
  LunarViper99: {
    pfp: 'pfps/viper.jpg',
    friends: 20,
    followers: 50,
    isFriend: true
  },
  SilentCactus27: {
    pfp: 'pfps/cactus.png',
    friends: 25,
    followers: 25,
    isFriend: true
  },
  VelvetFalcon63: {
    pfp: 'pfps/falcon.jpg',
    friends: 14,
    followers: 19,
    isFriend: true
  }
};

let activeReportUser = '';

// Hydrate Profile Page from ?user= query parameter
function initProfilePage() {
  const usernameEl = document.getElementById('username');
  if (!usernameEl) return;

  const params = new URLSearchParams(window.location.search);
  const requestedUser = params.get('user');
  const defaultKey = window.location.pathname.includes('FriendProfiles')
    ? 'CosmicOtter90'
    : 'RogueTurnip12';

  const profileKey = USER_PROFILES[requestedUser] ? requestedUser : defaultKey;
  const profile = USER_PROFILES[profileKey];

  document.title = profileKey;
  usernameEl.textContent = profileKey;

  const headerUsernameEl = document.getElementById('headerUsername');
  if (headerUsernameEl) {
    headerUsernameEl.textContent = profileKey;
  }

  const friendNumbEl = document.getElementById('friendNumb');
  if (friendNumbEl) {
    friendNumbEl.textContent = profile.friends;
  }

  const followNumbEl = document.getElementById('followNumb');
  if (followNumbEl) {
    followNumbEl.textContent = profile.followers;
  }

  const pfpEl = document.getElementById('profilePfp');
  if (pfpEl) {
    const baseIconsPath = window.location.pathname.includes('FriendProfiles')
      ? '../../icons/'
      : '../icons/';
    pfpEl.src = baseIconsPath + profile.pfp;
    pfpEl.alt = `${profileKey} profile picture`;
  }

  const sfrBtn = document.getElementById('SFRButton');
  if (sfrBtn) {
    if (profile.isFriend) {
      sfrBtn.classList.add('friended');
      sfrBtn.textContent = 'Unfriend';
    } else {
      sfrBtn.classList.remove('friended');
      sfrBtn.textContent = 'Send Friend Request';
    }
  }
}

document.addEventListener('DOMContentLoaded', initProfilePage);

// Dropdown Menu Toggle
function moreOptions() {
  const dropdown = document.getElementById('myDropdown');
  if (dropdown) {
    dropdown.classList.toggle('show');
  }
}

window.addEventListener('click', function (event) {
  if (!event.target.closest('.moreButton')) {
    document.querySelectorAll('.moreContent.show').forEach(dropdown => {
      dropdown.classList.remove('show');
    });
  }
});

// Report Modal Flow (Works from both Recent Users list & Profile pages)
function openReportModal(targetUsername) {
  const pageUser = document.getElementById('username')?.textContent?.trim();
  activeReportUser = targetUsername || pageUser || 'User';

  const targetSpan = document.getElementById('reportTargetName');
  if (targetSpan) {
    targetSpan.textContent = activeReportUser;
  }

  const reportSelect = document.getElementById('reportOptions');
  const reportBox = document.getElementById('reportBox');
  if (reportSelect) reportSelect.selectedIndex = 0;
  if (reportBox) reportBox.value = '';

  document.getElementById('reportPopup').classList.add('show');
  document.getElementById('blurBackground').classList.add('show');
}

function submitReport() {
  const confirmSpan = document.getElementById('reportedConfirmName');
  if (confirmSpan) {
    confirmSpan.textContent = activeReportUser || 'this user';
  }

  document.getElementById('reportPopup').classList.remove('show');
  document.getElementById('reportFeedback').classList.add('show');
  document.getElementById('blurBackground').classList.add('show');
}

function closeAllPopups() {
  document.getElementById('reportPopup')?.classList.remove('show');
  document.getElementById('reportFeedback')?.classList.remove('show');
  document.getElementById('blurBackground')?.classList.remove('show');
}

function reportPopupToggle() {
  const popup = document.getElementById('reportPopup');
  if (popup.classList.contains('show')) {
    closeAllPopups();
  } else {
    openReportModal();
  }
}

function reportFeedbackToggle() {
  closeAllPopups();
}

// Profile Relationship Toggles
function friendRequestToggle() {
  const sfrButton = document.getElementById('SFRButton');
  if (!sfrButton) return;

  if (sfrButton.classList.contains('sent')) {
    sfrButton.classList.remove('sent');
    sfrButton.textContent = 'Send Friend Request';
  } else {
    sfrButton.classList.add('sent');
    sfrButton.textContent = 'Cancel Friend Request';
  }
}

function unfriend() {
  const sfrButton = document.getElementById('SFRButton');
  const friendNumbEl = document.getElementById('friendNumb');
  if (!sfrButton) return;

  if (sfrButton.classList.contains('friended')) {
    sfrButton.classList.remove('friended');
    if (friendNumbEl) {
      friendNumbEl.textContent = Math.max(0, Number(friendNumbEl.textContent) - 1);
    }
    sfrButton.textContent = 'Send Friend Request';
  } else {
    friendRequestToggle();
  }
}

function followToggle() {
  const followButton = document.getElementById('followButton');
  const followerCount = document.getElementById('followNumb');
  if (!followButton || !followerCount) return;

  const followNumber = Number(followerCount.textContent);

  if (followButton.classList.contains('following')) {
    followButton.classList.remove('following');
    followButton.textContent = 'Follow';
    followerCount.textContent = Math.max(0, followNumber - 1);
  } else {
    followButton.classList.add('following');
    followButton.textContent = 'Unfollow';
    followerCount.textContent = followNumber + 1;
  }
}

function muteToggle() {
  const muteButton = document.getElementById('muteButton');
  if (!muteButton) return;

  if (muteButton.classList.contains('mutted')) {
    muteButton.classList.remove('mutted');
    muteButton.textContent = 'Mute';
  } else {
    muteButton.classList.add('mutted');
    muteButton.textContent = 'Unmute';
  }
}

function blockToggle() {
  const blockButton = document.getElementById('blockButton');
  if (!blockButton) return;

  if (blockButton.classList.contains('blocked')) {
    blockButton.classList.remove('blocked');
    blockButton.textContent = 'Block';
  } else {
    blockButton.classList.add('blocked');
    blockButton.textContent = 'Unblock';
  }
}