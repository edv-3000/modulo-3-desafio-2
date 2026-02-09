let uno = document.querySelector("#uno");
let dos = document.querySelector("#dos");
let tres = document.querySelector("#tres");
let total = 0;
let verificar = document.querySelector("#verificar");

const button = document.querySelector("#button");

button.addEventListener("click", () =>{
    total = Number(uno.value) + Number(dos.value) + Number(tres.value)
    if (total < 11){
        verificar.innerHTML = "llevas " + total + " stickers"
    }
    else verificar.innerHTML = "llevas demasiados stickers"

})
