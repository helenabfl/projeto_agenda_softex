const contatos = []

function menu(){
let opcao;
do {
  opcao = Number(prompt(
    "***AGENDA DE CONTATOS***\n"+
    "1 - Cadastrar contato\n"+
    "2 - Listar contatos\n"+
    "3 - Buscar contato\n"+
    "4 - Atualizar contato\n"+
    "5 - Remover contato\n"+
    "6 - Sair\n"+
    "Escolha uma opção:"));

    switch (opcao){
      case 1:
        cadastrarContato();
        break;
      case 2:
        listarContatos();
        break;
      case 3:
        buscarContato();
        break;
      case 4:
        atualizarContato();
        break;
      case 5:
        removerContato();
        break;
      case 6:
        alert("Saindo da agenda");
        break;   
      default:
      alert("Opção inválida!")     
    }
  } while (opcao !== 6);
}

function cadastrarContato() {
  let nome, telefone, email;

  do {
    nome = prompt("Digite o nome:").trim();
    if (!/^[A-Za-zÀ-ÿ\s]+$/.test(nome) || nome === "") {
      alert("Digite apenas letras e espaços.");
  } 
  } while (!/^[A-Za-zÀ-ÿ\s]+$/.test(nome) || nome === "");

  do {
    telefone = prompt("Digite o telefone:").trim();
    if (!/^\d+$/.test(telefone) || telefone === "") {
      alert("Digite apenas números.");
  }
  } while (!/^\d+$/.test(telefone) || telefone === "");

  do {
    email = prompt("Digite o email:").trim();
     if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email === "") {
      alert("Digite no formato nome@dominio.com");
  } 
  } while (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email === "");
contatos.push([nome, telefone, email]);
  alert("Contato cadastrado com sucesso!");
}


function listarContatos() {
  if(contatos.length === 0){
    alert("Nenhum contato cadastrado");
    return;
  }

  let lista = "*** Lista de Contatos***\n";
  for (let i = 0; i < contatos.length; i++){
    lista += `${i+1}. Nome: ${contatos[i][0]}, Telefone: ${contatos[i][1]}, Email: ${contatos[i][2]}\n`
  }

alert(lista);
}

function buscarContato(){
  let nomeBusca= prompt("Digite o contato que deseja buscar:");
  let encontrado = false;

  for (let i = 0; i < contatos.length; i++){
  if (contatos[i][0].toLowerCase() === nomeBusca.toLowerCase()){
    alert(`Contato encontrado: Nome: ${contatos[i][0]} Telefone: ${contatos[i][1]} Email: ${contatos[i][2]}`);
    encontrado = true;
    break;
  }
  }
  if (encontrado === false){
    alert("Contato não encontrado.");
  }
}

function atualizarContato() {
  let nomeBusca = prompt("digite o nome do contato que deseja atualizar");
  let encontrado = false;

for (let i = 0; i < contatos.length; i++) {
  if (contatos[i][0].toLowerCase() === nomeBusca.toLowerCase()) {
    let atualizado = false;

  let novoNome;
  do {
  novoNome = prompt("Novo nome:(deixe em branco se deseja manter o mesmo nome)", contatos[i][0]).trim();
  if (!novoNome) break;
  if (/^[A-Za-zÀ-ÿ\s]+$/.test(novoNome)) {
    contatos [i][0] = novoNome;
    atualizado = true;
    break;
  } else {
    alert("Digite apenas letras e espaços.")
  }
  } while (true);

  let novoTelefone;
  do {
  novoTelefone = prompt("Novo telefone:(deixe em branco se deseja manter o mesmo número)", contatos[i][1]).trim();  
  if (!novoTelefone) break;
  if (/^\d+$/.test(novoTelefone)) {
    contatos[i][1] = novoTelefone;
    atualizado = true;
    break;
  } else {
    alert("Digite apenas números.");
  }  
  } while (true);

  let novoEmail;
  do {
    novoEmail = prompt("Novo email:(deixe em branco se deseja manter o mesmo email)", contatos[i][2]).trim();
  if (!novoEmail) break;
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(novoEmail)) {
    contatos [i][2] = novoEmail;
    atualizado = true;
    break;
  } else {
    alert("Digite no formato nome@dominio.com");
  }  
  } while (true);

  if (atualizado) {
    alert("Contato atualizado!");
  }
  
  encontrado = true;
  break;
  }
  }

  if (!encontrado){
  alert("Contato não encontrado!")
  }
}

function removerContato(){
  let nomeBusca = prompt("Digite o nome do contato que deseja remover:");
  let encontrado = false;

  for(let i = 0; i < contatos.length; i++){
    if (contatos[i][0].toLowerCase() === nomeBusca.toLowerCase()) {
      contatos.splice(i, 1);
      alert("Contato removido!");
      encontrado = true;
      break;
    }
  }
  if (!encontrado){
    alert("Contato não encontrado");
  }
}

menu();