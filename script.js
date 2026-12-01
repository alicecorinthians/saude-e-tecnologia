
const questions = [
{
id: 1,
text: "1. Como a tecnologia pode contribuir para uma vida mais saudável?",
answers: [
{ text: "Utilizando aplicativos para acompanhar hábitos saudáveis.", type: "best" },
{ text: "Consultando informações de saúde em fontes confiáveis.", type: "change" },
{ text: "Utilizando dispositivos para acompanhar atividades físicas.", type: "normal" }
]
},

{
id: 2,
text: "2. Você recebe uma mensagem dizendo que um aplicativo pode substituir todos os médicos. O que faz?",
answers: [
{ text: "Acredita na mensagem e abandona as consultas.", type: "gameover" },
{ text: "Pesquisa a informação em fontes confiáveis.", type: "best" },
{ text: "Conversa com um profissional de saúde.", type: "change" },
{ text: "Ignora a mensagem e continua buscando informações confiáveis.", type: "normal" }
]
},

{
id: 3,
text: "3. Qual é a melhor maneira de proteger sua saúde mental no ambiente digital?",
answers: [
{ text: "Estabelecer limites de tempo de tela e fazer pausas.", type: "best" },
{ text: "Desativar notificações desnecessárias.", type: "change" },
{ text: "Alternar atividades digitais com atividades fora das telas.", type: "normal" }
]
},

{
id: 4,
text: "4. Um site desconhecido oferece um diagnóstico médico gratuito. Qual sua decisão?",
answers: [
{ text: "Informar todos os seus dados pessoais e seguir o diagnóstico.", type: "gameover" },
{ text: "Verificar a confiabilidade do site.", type: "best" },
{ text: "Procurar orientação de um profissional de saúde.", type: "change" },
{ text: "Consultar fontes oficiais de saúde.", type: "normal" }
]
},

{
id: 5,
text: "5. Como a tecnologia pode ajudar na prevenção de doenças?",
answers: [
{ text: "Acompanhando lembretes de vacinação e consultas.", type: "best" },
{ text: "Utilizando aplicativos confiáveis de monitoramento.", type: "change" },
{ text: "Buscando campanhas de prevenção na internet.", type: "normal" }
]
},

{
id: 6,
text: "6. Qual atitude demonstra responsabilidade ao compartilhar informações de saúde?",
answers: [
{ text: "Verificar a fonte e a veracidade antes de compartilhar.", type: "best" },
{ text: "Consultar páginas de instituições reconhecidas.", type: "change" },
{ text: "Ler a informação completa antes de repassá-la.", type: "normal" }
]
},

{
id: 7,
text: "7. Um colega oferece um medicamento pela internet sem receita. O que você faz?",
answers: [
{ text: "Compra o medicamento sem verificar sua procedência.", type: "gameover" },
{ text: "Procura orientação de um profissional de saúde.", type: "best" },
{ text: "Consulta informações em fontes oficiais.", type: "change" },
{ text: "Recusa a oferta e não utiliza o medicamento.", type: "normal" }
]
},

{
id: 8,
text: "8. Qual é uma forma adequada de utilizar a tecnologia para melhorar o sono?",
answers: [
{ text: "Ativar o modo noturno e evitar telas antes de dormir.", type: "best" },
{ text: "Programar lembretes para a hora de dormir.", type: "change" },
{ text: "Reduzir o brilho e as notificações à noite.", type: "normal" }
]
},

{
id: 9,
text: "9. Um aplicativo desconhecido solicita acesso aos seus dados médicos e à sua localização sem explicar o motivo. O que você faz?",
answers: [
{ text: "Autoriza tudo sem ler as permissões.", type: "gameover" },
{ text: "Verifica a política de privacidade e as permissões.", type: "best" },
{ text: "Procura outro aplicativo confiável.", type: "change" },
{ text: "Não fornece dados desnecessários.", type: "normal" }
]
},

{
id: 10,
text: "10. Qual é o melhor exemplo de equilíbrio entre saúde e tecnologia?",
answers: [
{ text: "Utilizar recursos digitais com responsabilidade, mantendo hábitos saudáveis fora das telas.", type: "best" },
{ text: "Usar aplicativos para organizar atividades físicas e descanso.", type: "change" },
{ text: "Aproveitar ferramentas digitais sem abandonar o convívio social.", type: "normal" }
]
}
];

// Dois caminhos possíveis
const paths = {
1: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
2: [1, 3, 2, 5, 4, 7, 6, 9, 8, 10]
};

let currentPath = 1;
let currentQuestion = 1;
let visited = [];
let score = 0;
let selected = false;

const startScreen = document.getElementById("start-screen");
const gameScreen = document.getElementById("game");
const endScreen = document.getElementById("end-screen");

function startGame() {
currentPath = 1;
currentQuestion = 1;
visited = [];
score = 0;

startScreen.hidden = true;
endScreen.hidden = true;
gameScreen.hidden = false;

showQuestion();
}

function showQuestion() {
selected = false;

const question = questions.find(q => q.id === currentQuestion);

if (!question) {
winGame();
return;
}

document.getElementById("progress").textContent =
`Pergunta ${visited.length + 1} de 10`;

document.getElementById("path").textContent =
`Caminho ${currentPath}`;

document.getElementById("progress-fill").style.width =
`${(visited.length / 10) * 100}%`;

document.getElementById("question").textContent = question.text;

document.getElementById("feedback").textContent = "";

document.getElementById("next-btn").hidden = true;

const answersDiv = document.getElementById("answers");
answersDiv.innerHTML = "";

question.answers.forEach(answer => {
const button = document.createElement("button");

button.className = "answer";
button.textContent = answer.text;

button.onclick = () => chooseAnswer(answer, button);

answersDiv.appendChild(button);
});
}

function chooseAnswer(answer, button) {
if (selected) return;

selected = true;

const buttons = document.querySelectorAll(".answer");
buttons.forEach(btn => btn.disabled = true);

if (answer.type === "gameover") {
button.classList.add("wrong");

gameOver();
return;
}

button.classList.add("correct");

visited.push(currentQuestion);

if (answer.type === "best") {
score += 10;

document.getElementById("feedback").textContent =
"🏆 Excelente! Você encontrou um atalho seguro e ganhou 10 pontos!";
}

else if (answer.type === "change") {
score += 7;

currentPath = currentPath === 1 ? 2 : 1;

document.getElementById("feedback").textContent =
"🔀 Muito bem! Você mudou para o outro caminho e ganhou 7 pontos!";
}

else {
score += 5;

document.getElementById("feedback").textContent =
"👍 Boa escolha! Você continua pelo caminho atual e ganhou 5 pontos!";
}

document.getElementById("next-btn").hidden = false;
}

function nextQuestion() {
const path = paths[currentPath];

const next = path.find(id => !visited.includes(id));

if (next === undefined) {
winGame();
return;
}

currentQuestion = next;

showQuestion();
}

function gameOver() {
gameScreen.hidden = true;
endScreen.hidden = false;

document.getElementById("end-title").textContent =
"💀 GAME OVER!";

document.getElementById("end-message").textContent =
"Você tomou uma decisão que colocou sua missão em risco. Aprenda com essa situação e tente novamente!";
}

function winGame() {
gameScreen.hidden = true;
endScreen.hidden = false;

document.getElementById("end-title").textContent =
"🏆 MISSÃO CONCLUÍDA!";

document.getElementById("end-message").textContent =
`Parabéns! Você completou as 10 perguntas e venceu a missão! Sua pontuação foi ${score} pontos.`;
}

function restartGame() {
startGame();
}

