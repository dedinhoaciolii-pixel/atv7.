//variaveis
document.write("<br> Nivel 1 - 1° Questão<br>")
let primeiro_numero = Number(prompt("Digite o primeiro numero:"))
let segundo_numero = Number(prompt("Digite o segundo numero:"))
let soma = (primeiro_numero + segundo_numero)


//soma dos numeros
document.write("Soma dos numeros = " + primeiro_numero)
document.write("<br> segundo numero = " + segundo_numero)
document.write("<br> total da soma = " + soma);


document.write("<br><br>")
document.write("<br> 2° Questão<br>")
let temperatura_celcius = Number(prompt("Digite o primeiro numero:"))
let temperatura_fahrenheit = Number((prompt("Digite o segundo numero:")))
let situacao = ((temperatura_celcius * 1.8) + 32)
let resultado = (temperatura_celcius * situacao);
document.write("Soma dos numeros = " + temperatura_celcius)
document.write("<br> segundo numero = " + temperatura_fahrenheit)
document.write("<br>(temperatura_celcius) = " + resultado);


document.write("<br><br>")
document.write("<br> 3° Questão<br>")
let raio = Number(prompt("Digite o primeiro numero:"))
let circulo = Number(prompt("Digite o segundo numero:"))
let situaca = ((circulo) = 3.14459 * 9)
let resultad = (raio * situaca)
document.write("Soma dos numeros = " + raio)
document.write("<br> segundo numero = " + circulo)
document.write("<br>(Raio) = " + resultad) 


document.write("<br><br>")
document.write("<br> 4° Questão<br>")
let preco_orifinal = Number(prompt("Digite o primeiro numero:"))
let porcentagem = Number(prompt("Digite o segundo numero:"))
let descont = ( preco_orifinal - porcentagem)
document.write("Soma dos numeros = " + preco_orifinal)
document.write("<br> segundo numero = " + porcentagem)
document.write("<br>(Preço com desconto:) " + descont)


document.write("<br><br>")
document.write("<br> Nivel 2 - 1° Questão<br>")
//operador matematico
// + soma | - subt | * mult | / div | % resto da div
let Numero_um = Number(prompt("Digite o primeiro numero:"))
let divicao = (Numero_um % 2)
if (divicao == 0 ){
    document.write("Numero Par: " + Numero_um)
    document.write("<br><br>")
}else{
    document.write("Numero Impar: " + Numero_um)
}


document.write("<br><br>")
document.write("<br>2° Questão<br>")
let numeroo_um = Number(prompt("Digite o primeiro numero:"))
let numeroo_dois = Number(prompt("Digite o segundo numero:"));

document.write("O primeiro número é: " + numeroo_um)
document.write("<br>O segundo número é: " + numeroo_dois)
if (numeroo_um > numeroo_dois) {
    document.write("<br>O maior número é:" + numeroo_um)
} else {
    document.write("<br> O maior é: " + numeroo_dois)}



document.write("<br><br>")
document.write("<br>3° Questão<br>")
let numero_1 = Number(prompt("Digite o primeiro numero:"))
let numero_2 = Number(prompt("Digite o segundo numero:"));
let numero_3 = Number(prompt("Digite o terceiro numero:"));

document.write("O primeiro número é: " + numero_1)
document.write("<br>O segundo número é: " + numero_2)
document.write("<br>O terceiro número é: " + numero_3)
if (numero_1 > numero_2 && numero_1 > numero_3) {
    document.write("<br>O maior número é:" + numero_1)
} else if(numero_2 > numero_1 && numero_2 > numero_3){
    document.write("<br> O maior é: " + numero_2)
} else {
    document.write("<br> O maior é: " + numero_3)}


document.write("<br><br>")
document.write("<br>4° Questão<br>")
let N1 = Number(prompt("Digite o primeiro numero:"))
let N2 = Number(prompt("Digite o segundo numero:"));

document.write("<br>subt: " + (N1 - N2))
document.write("<br>mult: " + (N1 * N2))
document.write("<br>divt: " + (N1 / N2))
document.write("<br>soma: " + (N1 + N2))
document.write("<br>resto da div: " + (N1 % N2))


document.write("<br><br>")
document.write("<br>5° Questão<br>")



