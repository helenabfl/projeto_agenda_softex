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
  let nome = prompt("Digite o nome:");
  let telefone = prompt("Digite o telefone:");
  let email = prompt("Digite o email:");

  contatos.push([nome, telefone, email]);
  alert("Contato cadastrado com sucesso!")
}

function listarContatos() {
  if(contatos.length === 0){
    alert("Nenhum contato cadastrado");
    return;
  }

  let lista = "*** Lista de Contatos***";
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

for (let i = 0; i < contatos.length; i++){
  if (contatos[i][0].toLowerCase() === nomeBusca.toLowerCase()){
    let novoNome = prompt("Novo nome:(deixe em branco se deseja manter o mesmo nome)", contatos[i][0]);
    let novoTelefone = prompt("Novo telefone:(deixe em branco se deseja manter o mesmo número)", contatos[i][1]);
    let novoEmail = prompt("Novo email:(deixe em branco se deseja manter o mesmo email", contatos[i][2]);

    if (novoNome) contatos[i][0] = novoNome;
    if (novoTelefone) contatos[i][1] = novoTelefone;
    if (novoEmail) contatos[i][2] = novoEmail;

    alert("Contato atualizado!");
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

  for(i = 0; i < contatos.length; i++){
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
