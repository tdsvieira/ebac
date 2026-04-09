function calcular(){


let peso = document.getElementById("peso").value;
let altura = document.getElementById("altura").value;

let resultado = Number(peso) / (Number(altura) * Number(altura));

document.getElementById("resultado").textContent = "Suas medidas são: " + resultado;

console.log(resultado);

if (resultado <= 18.4){
    document.getElementById("aviso").textContent = "Você está desnutrido, coma mais!!"
}else if (resultado >= 18.5 && resultado <= 24.9){
    document.getElementById("aviso").textContent = "Você tem peso normal"
}else if (resultado >= 25 && resultado <= 29.9){
    document.getElementById("aviso").textContent = "Você está com excesso de peso"
}else {
    document.getElementById("aviso").textContent = "Você está muito gordo pare de comer"
}

}
