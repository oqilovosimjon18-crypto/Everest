
let cart_modal = document.querySelector(".cart_modal")
let burger_menu = document.querySelector(".burger_menu_img");
let close_menu = document.querySelector(".close_menu_img");

const open = () => {
    cart_modal.style.display="block";
    // close_menu.style.display="block";
}
burger_menu.addEventListener("click",open)

const close = () => {
    cart_modal.style.display="none ";
}
close_menu.addEventListener("click",close)

let join = document.querySelectorAll("#join");
let login_section = document.getElementById("login_section");

const display_block = () => {
    login_section.style.display="block"
}
const display_none = () => {
    login_section.style.display="none"
}
join,addEventListener("click",display_block);
