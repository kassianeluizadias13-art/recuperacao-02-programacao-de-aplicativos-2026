let visitas = [
    {
        id: 1,
        empresa: "Cerâmica Vale Azul",
        cidade: "Tijucas",
        area: "Produção",
        turma: "DS 2026",
        responsavel: "Ana Ribeiro",
        data: "2026-12-15",
        horario: "08:30",
        vagas: 20,
        observacoes: "Usar calçado fechado."
    },
    {
        id: 2,
        empresa: "Centro Logístico Horizonte",
        cidade: "Itajaí",
        area: "Logística",
        turma: "LOG 2026",
        responsavel: "Marcos Lima",
        data: "2026-12-17",
        horario: "13:45",
        vagas: 16,
        observacoes: ""
    }
];

function mostrar() {
    const listaVisitas = document.getElementById("lista-visitas")

    listaVisitas.innerHTML = ""
    for(var visita of visitas){
   
        listaVisitas.innerHTML += `
        <ul>
                <h2 id="empresa">${visita.empresa}</h2>
                <h2 id="cidade">${visita.cidade}</h2>
                <p id="area"> Area: ${visita.area}
                <p id="vagas">Vagas: ${visita.vagas}</p>
                <p id="responsavel">Responsavel: ${visita.responsavel}</p>
                <p id="turma">Turma: ${visita.turma}</p>
                <p id="horario">Horário: ${visita.horario}
                <p id="observacoes">Observaçoes: ${visita.observacoes} </p>
                <div id="data">Data: ${visita.data}</div>
                <button  id="btnExcluir "type="button" onclick="excluirVisita(${visita.id})">Excluir</button>

            </ul>
                   `


    }
    
}

const btnCadastrar = document.getElementById("botao-salvar")


btnCadastrar.addEventListener("click", () => {

var empresa = document.getElementById("empresa").value
var cidade = document.getElementById("cidade").value
var area = document.getElementById("area").value
   var vagas = document.getElementById("vagas").value
   var responsavel = document.getElementById("responsavel").value
   var turma = document.getElementById("turma")
   var horario = document.getElementById("horario").value
   var observacoes = document.getElementById("observacoes").value


  var novaVisita = {
        id: visitas.id,
        empresa: empresa,
        cidade: cidade,
        area: area,
        turma: turma,
        responsavel:responsavel,
        data: data,
        horario: horario,
        vagas: vagas,
        observacoes:observacoes
    }
    visitas.push(novaVisita)
    mostrar()
  
    
}

)

function excluirVisita(id){
    var querDeletar = confirm("DESEJA MESMO APAGAR A VISITA?")
    if (querDeletar === false) {
        return;
    }

    visitas = visitas.filter((item) => item.id !== id);
    mostrar();
}


mostrar()