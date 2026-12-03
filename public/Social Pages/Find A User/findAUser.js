function filterShow(){
    const filterBox = document.getElementById("filter");
    const matchmakeBox = document.getElementById("matchmake");

    if (filterBox.classList.contains("hidden")){

        filterBox.classList.toggle("hidden");

        if(!matchmakeBox.classList.contains("hidden")){
            matchmakeBox.classList.toggle("hidden");
        }
    }
}

function matchmakeShow(){
   const filterBox = document.getElementById("filter");
    const matchmakeBox = document.getElementById("matchmake");

    if (matchmakeBox.classList.contains("hidden")){

        matchmakeBox.classList.toggle("hidden");

        if(!filterBox.classList.contains("hidden")){
            filterBox.classList.toggle("hidden");
        }
    }
}