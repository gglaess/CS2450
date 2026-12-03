function filterShow(){
    const filterBox = document.getElementById("filter");
    const matchmakeBox = document.getElementById("matchmake");

    filterBox.classList.remove("hidden");
    matchmakeBox.classList.add("hidden");
}

function matchmakeShow(){
    const filterBox = document.getElementById("filter");
    const matchmakeBox = document.getElementById("matchmake");

    matchmakeBox.classList.remove("hidden");
    filterBox.classList.add("hidden");
}

function loadGifShow(){
    document.getElementById("loadingGif").classList.remove("hideImg");
}