import { useState } from "react";
import "./App.css";

const perguntas = [
  {
    pergunta: "Quantos discípulos Jesus tinha?",
    opcoes: ["10", "11", "12", "13"],
    correta: "12"
  },
  {
    pergunta: "Quem construiu a arca?",
    opcoes: ["Moisés", "Noé", "Abraão", "Davi"],
    correta: "Noé"
  },
  {
    pergunta: "Quem foi lançado na cova dos leões?",
    opcoes: ["Daniel", "José", "Jonas", "Paulo"],
    correta: "Daniel"
  },
  {
    pergunta: "Quem derrotou Golias?",
    opcoes: ["Saul", "Davi", "Salomão", "Samuel"],
    correta: "Davi"
  },
  {
    pergunta: "Qual foi o primeiro homem criado por Deus?",
    opcoes: ["Noé", "Adão", "Abraão", "Isaque"],
    correta: "Adão"
  },
  {
    pergunta: "Qual foi a primeira mulher criada por Deus?",
    opcoes: ["Maria", "Sara", "Eva", "Marta"],
    correta: "Eva"
  },
  {
    pergunta: "Quem recebeu os Dez Mandamentos?",
    opcoes: ["Moisés", "Josué", "Elias", "Jacó"],
    correta: "Moisés"
  },
  {
    pergunta: "Em que cidade Jesus nasceu?",
    opcoes: ["Jerusalém", "Belém", "Nazaré", "Cafarnaum"],
    correta: "Belém"
  },
  {
    pergunta: "Quem traiu Jesus?",
    opcoes: ["Pedro", "João", "Judas", "Tiago"],
    correta: "Judas"
  },
  {
    pergunta: "Quantos dias Jesus ficou no deserto?",
    opcoes: ["7", "12", "30", "40"],
    correta: "40"
  },
  {
    pergunta: "Quem foi engolido por um grande peixe?",
    opcoes: ["Jonas", "Daniel", "Elias", "Moisés"],
    correta: "Jonas"
  },
  {
    pergunta: "Qual era o nome da mãe de Jesus?",
    opcoes: ["Marta", "Maria", "Isabel", "Ana"],
    correta: "Maria"
  },
  {
    pergunta: "Quem negou Jesus três vezes?",
    opcoes: ["Pedro", "Judas", "João", "Tomé"],
    correta: "Pedro"
  },
  {
    pergunta: "Qual foi o primeiro milagre de Jesus?",
    opcoes: [
      "Curar um cego",
      "Transformar água em vinho",
      "Multiplicar pães",
      "Andar sobre as águas"
    ],
    correta: "Transformar água em vinho"
  },
  {
    pergunta: "Quem foi o homem mais forte da Bíblia?",
    opcoes: ["Davi", "Sansão", "Saul", "Golias"],
    correta: "Sansão"
  },
  {
    pergunta: "Qual rei pediu sabedoria a Deus?",
    opcoes: ["Davi", "Saul", "Salomão", "Ezequias"],
    correta: "Salomão"
  },
  {
    pergunta: "Quem batizou Jesus?",
    opcoes: ["Pedro", "João Batista", "Paulo", "Tiago"],
    correta: "João Batista"
  },
  {
    pergunta: "Em qual rio Jesus foi batizado?",
    opcoes: ["Nilo", "Jordão", "Eufrates", "Tigre"],
    correta: "Jordão"
  },
  {
    pergunta: "Quem foi vendido pelos irmãos?",
    opcoes: ["José", "Benjamim", "Jacó", "Esaú"],
    correta: "José"
  },
  {
    pergunta: "Qual animal falou com Balaão?",
    opcoes: ["Cavalo", "Jumenta", "Leão", "Ovelha"],
    correta: "Jumenta"
  },
  {
    pergunta: "Quem liderou o povo depois de Moisés?",
    opcoes: ["Josué", "Arão", "Calebe", "Samuel"],
    correta: "Josué"
  },
  {
    pergunta: "Qual discípulo duvidou da ressurreição de Jesus?",
    opcoes: ["Pedro", "João", "Tomé", "André"],
    correta: "Tomé"
  },
  {
    pergunta: "Qual era a profissão de Pedro?",
    opcoes: ["Carpinteiro", "Pescador", "Pastor", "Médico"],
    correta: "Pescador"
  },
  {
    pergunta: "Quem escreveu muitos Salmos?",
    opcoes: ["Davi", "Moisés", "Paulo", "Lucas"],
    correta: "Davi"
  },
  {
    pergunta: "Qual é o último livro da Bíblia?",
    opcoes: ["Romanos", "Apocalipse", "Atos", "Hebreus"],
    correta: "Apocalipse"
  },
  {
    pergunta: "Qual é o primeiro livro da Bíblia?",
    opcoes: ["Êxodo", "Gênesis", "Levítico", "Mateus"],
    correta: "Gênesis"
  },
  {
    pergunta: "Quem subiu ao céu em uma carruagem de fogo?",
    opcoes: ["Elias", "Eliseu", "Moisés", "Enoque"],
    correta: "Elias"
  },
  {
    pergunta: "Quem interpretou sonhos no Egito?",
    opcoes: ["José", "Daniel", "Moisés", "Salomão"],
    correta: "José"
  },
  {
    pergunta: "Quantos livros tem o Novo Testamento?",
    opcoes: ["27", "39", "66", "12"],
    correta: "27"
  },
  {
    pergunta: "Quem foi o apóstolo conhecido como Paulo?",
    opcoes: ["Saulo", "Simão", "Barnabé", "Timóteo"],
    correta: "Saulo"
  }
];

function App() {
  const [nome, setNome] = useState("");
  const [data, setData] = useState("");
  const [iniciado, setIniciado] = useState(false);
  const [indice, setIndice] = useState(0);
  const [pontos, setPontos] = useState(0);
  const [finalizado, setFinalizado] = useState(false);

  function iniciarQuiz() {
    if (nome.trim() === "" || data === "") {
      alert("Preencha o nome do aluno e a data.");
      return;
    }
    setIniciado(true);
  }

  function responder(opcao) {
    if (opcao === perguntas[indice].correta) {
      setPontos(pontos + 1);
    }

    if (indice + 1 < perguntas.length) {
      setIndice(indice + 1);
    } else {
      setFinalizado(true);
    }
  }

  function reiniciar() {
    setNome("");
    setData("");
    setIniciado(false);
    setIndice(0);
    setPontos(0);
    setFinalizado(false);
  }

  return (
      <div className="container">
        <div className="card">
          <h1>Quiz Bíblico</h1>

          {!iniciado && (
              <div>
                <input
                    type="text"
                    placeholder="Nome do aluno"
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                />

                <input
                    type="date"
                    value={data}
                    onChange={(e) => setData(e.target.value)}
                />

                <button onClick={iniciarQuiz}>Iniciar Quiz</button>
              </div>
          )}

          {iniciado && !finalizado && (
              <div>
                <p className="info">
                  Aluno: <strong>{nome}</strong> | Data: <strong>{data}</strong>
                </p>

                <h2>
                  Pergunta {indice + 1} de {perguntas.length}
                </h2>

                <p className="pergunta">{perguntas[indice].pergunta}</p>

                <div className="opcoes">
                  {perguntas[indice].opcoes.map((opcao, i) => (
                      <button key={i} onClick={() => responder(opcao)}>
                        {opcao}
                      </button>
                  ))}
                </div>
              </div>
          )}

          {finalizado && (
              <div>
                <h2>Resultado Final</h2>
                <p>Aluno: {nome}</p>
                <p>Data: {data}</p>
                <h3>
                  Você acertou {pontos} de {perguntas.length} perguntas.
                </h3>

                <button onClick={reiniciar}>Fazer novamente</button>
              </div>
          )}
        </div>
      </div>
  );
}

export default App;