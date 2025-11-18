const carro = document.getElementById("carro");


function Abrir(){
    carro.src = "img1.png";
    document.body.style.background = "rgba(0, 0, 0, 1)"
}
function Fechar(){
    carro.src = "img2.png";
    document.body.style.background = "rgba(0, 0, 0, 1)"
}


btnFechar.onclick = Fechar;
btnAbrir.onclick = Abrir;