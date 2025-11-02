let menuIconBox = document.querySelector(".menu-icon-box");
let box = document.querySelector(".box");

menuIconBox.onclick = function() {
    menuIconBox.classList.toggle("active");
    box.classList.toggle("active");
}
document.onclick = function(e){
    if(!menu-icon-box.contains(e.target) && !box.contains(e.target)){
    menuIconBox.classList.remove("active");
    box.classList.remove("active");

    }
}
