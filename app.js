const btn=document.getElementById("btn1");
const btn2=document.getElementById("btn2");
const btn3=document.getElementById("btn3");
const titulo=document.getElementById("titulo");
const div1=document.getElementById("div1");


btn1.addEventListener("click", function(){
titulo.textContent = "Texto cambiado";
titulo.style.color = "blue";

});
btn2.addEventListener("click", function(){
    titulo.textContent = "Hola"
    titulo.style.color = "black";
});
btn3.addEventListener("click", function(){
    div1.classList.toggle(".activa")
});;