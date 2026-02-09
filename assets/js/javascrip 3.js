let select1 = document.querySelector("#select-1");
let select2 = document.querySelector("#select-2");
let select3 = document.querySelector("#select-3");
let total = 0

const button = document.querySelector(".boton");
let resultado = document.querySelector("#resultado");

button.addEventListener("click", () =>{
    total = select1.value + select2.value + select3.value;

    if (total == 911){
        resultado.innerHTML = "password 1 correcto";

    } else if (total == 714){
        resultado.innerHTML = "password 2 correcto";

    } else resultado.innerHTML = "password incorrecto";

})


