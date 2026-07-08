console.log("hello world");
let nome = prompt("Qual é o seu nome?");
console.log("Olá, " + nome + " você é gay!");
alert("Olá, " + nome + " você é gay!");
function calc() {

    let alt = document.getElementById("alt").value;
    let pes = document.getElementById("pes").value;

    alt = parseInt(alt);
    pes = parseInt(pes);

    let imc = pes / alt ** 2;

    document.getElementById("reim").textContent += imc

    alert("Seu IMC é de: " + imc + "");

    if (imc < 16) {
        alert("Você tem magreza grau III");
        let cla = "Magreza grau III"
        document.getElementById("class").textContent += cla
    } else if (imc < 17) {
        alert("Você tem magreza grau II");
        let cla = "Magreza grau II"
        document.getElementById("class").textContent += cla
    } else if (imc < 18.5) {
        alert("Você tem magreza grau I");
        let cla = "Magreza grau I"
        document.getElementById("class").textContent += cla
    } else if (imc < 25) {
        alert("Você é saudável");
        let cla = "Saúdavel"
        document.getElementById("class").textContent += cla
    } else if (imc < 30) {
        alert("Você tem sobrepeso");
        let cla = "Sobrepeso"
        document.getElementById("class").textContent += cla
    } else if (imc < 35) {
        alert("Você tem obesidade grau I");
        let cla = "Obesidade grau I"
        document.getElementById("class").textContent += cla
    } else if (imc < 40) {
        alert("Você tem Obesidade grau II");
        let cla = "Obesidade grau II"
        document.getElementById("class").textContent += cla
    } else if (imc > 40) {
        alert("Você tem obesidade grau III");
        let cla = "Obesidade grau III"
        document.getElementById("class").textContent += cla
    }
}