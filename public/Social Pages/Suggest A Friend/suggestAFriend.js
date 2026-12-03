// Source - https://stackoverflow.com/a/26137399
// Posted by Bhushan Kawadkar, modified by community. See post 'Timeline' for change history
// Retrieved 2026-11-30, License - CC BY-SA 3.0

//Used ChatGPT to figure out how to implement correctly (what needed to be added like jquery)
//also used to make it disable instead of hide
$(document).ready(function(){
   $('select').on('change', function(event ) {
       //restore previously selected value
       var prevValue = $(this).data('previous');
       $('select').not(this).find('option[value="'+prevValue+'"]').prop('disabled', false);
       //hide option selected                
       var value = $(this).val();
       //update previously selected data
       $(this).data('previous',value);
       $('select').not(this).find('option[value="'+value+'"]').prop('disabled', true);
   });
});


//toggles popups
function suggestConfirmation(){
    document.getElementById("suggestConfirm").classList.toggle("show");
    document.getElementById("blurBackground").classList.toggle("show");
}
function submitFeedbackToggle(){
    document.getElementById("suggestFeedback").classList.toggle("show");
    document.getElementById("blurBackground").classList.toggle("show");
}

//undoos popup if no input and gives error

// Source - https://stackoverflow.com/a/65161934
// Posted by Lemondoge, modified by community. See post 'Timeline' for change history
// Retrieved 2026-11-30, License - CC BY-SA 4.0
// (for how to do the custom validity)
function editConfirmationText(){
    const firstUsername = document.getElementById("user1");
    const secondUsername = document.getElementById("user2");
    const confirmUser1 = document.getElementById("username1");
    const confirmUser2 = document.getElementById("username2");

    if (firstUsername.value === ""){
        firstUsername.setCustomValidity("Please select a user to suggest.");
        firstUsername.reportValidity();
    }
    else if(secondUsername.value === ""){
        secondUsername.setCustomValidity("Please select a user to suggest.");
        secondUsername.reportValidity();
    }
    else{
        firstUsername.setCustomValidity("");
        secondUsername.setCustomValidity("");

        confirmUser1.textContent = firstUsername.value;
        confirmUser2.textContent = secondUsername.value;
        suggestConfirmation();
    }
    

}

// used chatGPT to create
function changePFP(userNumber){
    // Get the selected username
    const username = document.getElementById("user" + userNumber).value;

    // Get the corresponding profile picture
    const profilePicture = document.getElementById("pfp" + userNumber);
    
    // Change the image depending on the selected username
    switch(username) {

        case "CosmicOtter90":
            profilePicture.src = "../Icons/pfps/SeaOtter.jpg";
            break;

        case "CrispyToast71":
            profilePicture.src = "../Icons/pfps/toast.jpg";
            break;

        case "FrostPanda18":
            profilePicture.src = "../Icons/pfps/pandasPFP.png";
            break;

        case "LunarViper99":
            profilePicture.src = "../Icons/pfps/viper.jpg";
            break;

        case "SilentCactus27":
            profilePicture.src = "../Icons/pfps/cactus.png";
            break;

        case "VelvetFalcon63":
            profilePicture.src = "../Icons/pfps/falcon.jpg";
            break;

        default:
            profilePicture.src = "../Icons/defaultPerson.png";
    }
}


