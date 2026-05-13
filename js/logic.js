console.clear();

//Dados
var email = "carlos.eptfreitas@senacsp.br";
var nomeUsuario = "Carlos Eduardo";

//Informaçoes
var data = "17/04/2026";
var nomeDoMedicamento = "Paracetamol";
var dosagemMg = 500;
var dosesPorDia = 3;
var horasDias = 24;

console.log(" =====Valor da váriaves===== ")
console.log("Tipo da variável email é: " + typeof (email));
console.log("Tipo da variável nomeUsuario é: " + typeof (nomeUsuario));
console.log("Tipo da variável data é: " + typeof (data));
console.log("Tipo da variável nomeDoMedicamento é: " + typeof (nomeDoMedicamento));
console.log("Tipo da variável dosagemMG é: " + typeof (dosagemMg));
console.log("Tipo da variável dosesPorDia é: " + typeof (dosesPorDia));
console.log("Tipo da variável horasDias é: " + typeof (horasDias));



// Rensponsalvel por fazer o calculo da Medicação
function calcularDosagem(dosagemMg, dosesPorDia) {
    //Multipllica a dosagem(ex:500mg) pelas doses no dia (ex:4)
    resultado = dosagemMg * dosesPorDia;
    return resultado;

}


function vezesAoDia(horasDias,dosesPorDia){
    resultado1 = horasDias / dosesPorDia;
    return resultado1;
}
resultado = calcularDosagem(dosagemMg, dosesPorDia);
resultado1 = vezesAoDia(horasDias,dosesPorDia)

var resultado;
var resultado1;

//Resusltado Descritos
console.log("=== RESULTADO DO MEDICHORA ===");
console.log("O valor da variável nomeUsuario é: " + nomeUsuario);
console.log("------------------------------");
console.log("O paciente " + nomeUsuario + " do email: " + email + " \nDeve tomar o medicamento " + nomeDoMedicamento + " no dia " + data + ".");
console.log("Deve ser ingerido " + dosagemMg + "mg, " +  dosesPorDia + " vezes ao dia, de " + resultado1 +  " em " + resultado1 + "horas.");
console.log("O resultado final é: " + resultado + "mg por dia.");

console.log(
    `Medicamento: ${nomeDoMedicamento}`
)