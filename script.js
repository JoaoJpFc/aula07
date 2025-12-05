

const cliente = {
    nome: document.querySelector("#nome-cliente").value,
    cpf: document.querySelector("#cpf").value,
    formulário: document.querySelector("form")
}
const endereco = {
    cep: document.querySelector("#cep"),
    logradouro: document.querySelector("#logradouro"),
    numero: document.querySelector("#numero"),
    complemento: document.querySelector("#complemento"),
    bairro: document.querySelector("#bairro"),
    cidade: document.querySelector("#cidade"),
    uf: document.querySelector("#uf"),
}

//Adiciona um "ouvinte" para capturar o disparo do evento de submit do formulário
cliente.formulario.addEventListener('submit', (evento) =>{
evento.preventDefault();// Importa o reload automático da página
     consultaCEP(cep.value);

});

async function consultaCEP(cep){

    const url = await fetch(`https://viacep.com.br/ws/${cep}/json/`)
    const resposta = await url.json();

    const dadosDoCep = {
        logradouro: resposta.logradouro,
        complemento: resposta.complemento,
        bairro: resposta.bairro,
        cidade: resposta.cidade,
        uf: resposta.uf
    };
    console.log(dadosDoCep);
    return dadosDoCep;
    }

    consultarCEP(cep);