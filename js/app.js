const InputNome = document.getElementById("nome");
const InputEmail = document.getElementById("email");
const InputRemedio = document.getElementById("remedio");
const InputData = document.getElementById("data");
const InputQtn = document.getElementById("qtn");


const KeyNome = "mh-nome";
const KeyEmail = "mh-email";
const KeyRemedio = "mh-remedio";
const KeyData = "mh-data";
const KeyQtn = "mh-qtn";

function SalvarNome() {
    localStorage.setItem("mh-nome", InputNome.value);
}
function SalvarEmail() {
    localStorage.setItem("mh-email", InputEmail.value);
}
function SalvarRemedio() {
    localStorage.setItem("mh-remedio", InputRemedio.value);
}
function SalvarData() {
    localStorage.setItem("mh-data", InputData.value);
}
function SalvarQtn() {
    localStorage.setItem("mh-qtn", InputQtn.value);
}


InputNome.addEventListener("input", SalvarNome);
InputEmail.addEventListener("input", SalvarEmail);
InputRemedio.addEventListener("input", SalvarRemedio);
InputData.addEventListener("change", SalvarData);
InputQtn.addEventListener("change", SalvarQtn);

function carregarDados() {
    const nomeSalvo = localStorage.getItem("mh-nome");
    const emailSalvo = localStorage.getItem("mh-email");
    const remedioSalvo = localStorage.getItem("mh-remedio");
    const dataSalva = localStorage.getItem("mh-data");
    const qtnSalva = localStorage.getItem("mh-qtn");


    if (nomeSalvo !== null) {
        InputNome.value = nomeSalvo;
    }
    if (emailSalvo !== null) {
        InputEmail.value = emailSalvo;
    }
    if (remedioSalvo !== null) {
        InputRemedio.value = remedioSalvo;
    }
    if (dataSalva !== null) {
        InputData.value = dataSalva;
    }
    if (qtnSalva !== null) {
        InputQtn.value = qtnSalva;
    }

}




carregarDados();



