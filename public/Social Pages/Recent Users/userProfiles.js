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
}

function reportFeedbackToggle(){
  document.getElementById("reportFeedback").classList.toggle("show");
}