const boton1 = document.getElementById("boton1");
const imagen = document.getElementById("imagen");
const sonido = new Audio("abuela-mp3..mp3")




boton1.addEventListener("click", function (){
    imagen.style.display = "block";
    sonido.play();
    alert("QUE RICOOO SIIIIIIIIIIIIII UFFFFFFFFFFFFFF");
});