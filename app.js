const btn1=document.getElementById("btn1");
const btn2=document.getElementById("btn2");
const btn3=document.getElementById("btn3");
const btn4=document.getElementById("btn4");
const btn5=document.getElementById("btn5");
const titulo=document.getElementById("titulo");
const div1=document.getElementById("div1");
const in1=document.getElementById("in1");
const p2=document.getElementById("p2"); 
const p3=document.getElementById("p3");
let contador=0;


btn1.addEventListener("click", function(){
titulo.textContent = "Texto cambiado";
titulo.style.color = "blue";

});
btn2.addEventListener("click", function(){
    titulo.textContent = "Hola";
    titulo.style.color = "black";
});
btn3.addEventListener("click", function(){
    div1.classList.toggle("activa");
});;
in1. addEventListener("input", function(){
    p2.textContent = "Hola, " + in1.value;
});
btn4.addEventListener("click", function(){
   
    contador++;
    p3.textContent = contador;
});
btn5.addEventListener("click", function(){
    if(contador > 0){
    contador--;
    p3.textContent= contador;
}});