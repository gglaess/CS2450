// Credit: https://www.w3schools.com/howto/howto_js_dropdown.asp 

/* When the user clicks on the button,
toggle between hiding and showing the dropdown content */
function moreOptions() {
  document.getElementById("myDropdown").classList.toggle("show");
}

// Close the dropdown menu if the user clicks outside of it
window.onclick = function(event) {
  if (!event.target.matches('.dropbtn')) {
    var dropdowns = document.getElementsByClassName("moreContent");
    var i;
    for (i = 0; i < dropdowns.length; i++) {
      var openDropdown = dropdowns[i];
      if (openDropdown.classList.contains('show')) {
        openDropdown.classList.remove('show');
      }
    }
  }
}

function reportPopupToggle(){
  document.getElementById("reportPopup").classList.toggle("show");
  document.getElementById("blurBackground").classList.toggle("show"); //ChatGPT
}

function reportFeedbackToggle(){
  document.getElementById("reportFeedback").classList.toggle("show");
  document.getElementById("blurBackground").classList.toggle("show"); //I know it disables after pressing report and then immediately reinables but im lazy and it works :) -gavin
}

// All 4 toggles just change text in drop down (follow change number)
function friendRequestToggle(){
  const SFRbutton = document.getElementById("SFRButton");

  if (SFRbutton.classList.contains("sent")){
    SFRbutton.classList.toggle("sent");
    SFRbutton.textContent = "Send Friend Request";
  }
  else{
    SFRbutton.classList.toggle("sent");
    SFRbutton.textContent = "Cancel Friend Request";
  }

}
function followToggle(){
  const followButton = document.getElementById("followButton");
  const followerCount = document.getElementById("followNumb");
  let followNumber = Number(followerCount.textContent);

  if (followButton.classList.contains("following")){
    followButton.classList.toggle("following");
    followButton.textContent = "Follow";
    followerCount.textContent = followNumber - 1;
  }
  else{
    followButton.classList.toggle("following");
    followButton.textContent = "Unfollow";
    followerCount.textContent = followNumber + 1;
  }

}
function muteToggle(){
  const muteButton = document.getElementById("muteButton");
  
  if (muteButton.classList.contains("mutted")){
    muteButton.classList.toggle("mutted");
    muteButton.textContent = "Mute";
  }
  else{
    muteButton.classList.toggle("mutted");
    muteButton.textContent = "Unmute";
  }

}
function blockToggle(){
  const blockButton = document.getElementById("blockButton");
  
  if (blockButton.classList.contains("blocked")){
    blockButton.classList.toggle("blocked");
    blockButton.textContent = "Block";
  }
  else{
    blockButton.classList.toggle("blocked");
    blockButton.textContent = "Unblock";
  }

}

//for friends list
function unfriend(){
  if (document.getElementById("SFRButton").classList.contains("friended")){
    document.getElementById("SFRButton").classList.toggle("friended");
    document.getElementById("friendNumb").textContent =  Number(document.getElementById("friendNumb").textContent) -1;
    document.getElementById("SFRButton").textContent = "Send Friend Request";
  }
  else{
    friendRequestToggle();
  }

}