// 1. Estrutura de Perguntas
const perguntas = [
    { p: "Qual é o seu principal objetivo?", op: ["✈️ Viagens", "💼 Trabalho", "📚 Estudos", "🎬 Filmes"] },
    { p: "Como você definiria seu nível atual?", op: ["Zero", "Básico", "Intermediário", "Avançado"] },
    { p: "Qual o seu maior desafio?", op: ["Falar", "Gramática", "Entender nativos", "Vocabulário"] },
    { p: "Quanto tempo por dia você tem?", op: ["15 min", "30 min", "1 hora", "Mais de 1 hora"] },
    { p: "Qual seu estilo preferido?", op: ["🎮 Gamificado", "📖 Leitura", "🎥 Vídeos", "🗣️ Conversa"] }
];

// 2. Mapa de Personalização
const guiaPersonalizacao = {
    "✈️ Viagens": "Vamos focar em inglês para aeroportos, hotéis e turismo!",
    "💼 Trabalho": "Prepararemos você para reuniões, e-mails e entrevistas em inglês.",
    "📚 Estudos": "Vamos fortalecer sua base acadêmica e escrita formal.",
    "🎬 Filmes": "Aprenderemos através de contextos de filmes, séries e cultura pop.",
    "Zero": "Começaremos do absoluto zero, sem pressa e com muita base.",
    "Básico": "Vamos reforçar seu vocabulário e estruturas simples de frase.",
    "Intermediário": "Foco total em fluidez e complexidade de comunicação.",
    "Avançado": "Vamos aprimorar seu vocabulário técnico e expressões idiomáticas.",
    "Falar": "Teremos sessões focadas em pronúncia e confiança oral.",
    "Gramática": "Quebraremos a gramática em partes simples e práticas.",
    "Entender nativos": "Treinamento intensivo de Listening com áudios reais.",
    "Vocabulário": "Aprenderemos palavras novas através de associações visuais.",
    "15 min": "Criamos um plano de 'Micro-aprendizado' para resultados rápidos.",
    "30 min": "Ritmo constante para um progresso sólido.",
    "1 hora": "Plano de imersão profunda para aprender rápido.",
    "Mais de 1 hora": "Plano intensivo de alta performance.",
    "🎮 Gamificado": "Aulas interativas com pontuação e desafios.",
    "📖 Leitura": "Textos e artigos diários para expandir seu horizonte.",
    "🎥 Vídeos": "Conteúdo visual e auditivo para seu aprendizado.",
    "🗣️ Conversa": "Foco em conversação e trocas práticas."
};

// 3. Mapa de Níveis do App
const nivelPorResposta = {
    "Zero": "facil",
    "Básico": "facil",
    "Intermediário": "intermediario",
    "Avançado": "dificil"
};

// 4. Variáveis de Controle
let indiceAtual = 0;
let respostasUsuario = [];

const telaInicial = document.getElementById('tela-inicial');
const quizContainer = document.getElementById('quiz-container');
const conteudoPrincipal = document.getElementById('conteudo-principal');
const btnIniciar = document.getElementById('btn-iniciar');
const btnVoltar = document.getElementById('btn-voltar'); // Certifique-se de que este ID existe no seu HTML

// 5. Iniciar Quiz
btnIniciar.addEventListener('click', () => {
    telaInicial.style.display = 'none';
    quizContainer.style.display = 'block';
    mostrarPergunta();
});

// 6. Botão Voltar
btnVoltar.addEventListener('click', () => {
    if (indiceAtual > 0) {
        respostasUsuario.pop(); // Remove a última resposta
        indiceAtual--;          // Volta o índice
        mostrarPergunta();      // Atualiza a tela
    }
});

// 7. Mostrar Pergunta
function mostrarPergunta() {
    const perguntaEl = document.getElementById("pergunta");
    const opcoesEl = document.getElementById("opcoes");
    
    // Mostra ou esconde o botão voltar
    btnVoltar.style.display = (indiceAtual > 0) ? 'block' : 'none';

    perguntaEl.textContent = perguntas[indiceAtual].p;
    opcoesEl.innerHTML = "";
    
    perguntas[indiceAtual].op.forEach(op => {
        const btn = document.createElement("button");
        btn.className = "opcao-btn";
        btn.textContent = op;
        btn.onclick = () => salvarResposta(op);
        opcoesEl.appendChild(btn);
    });
}

// 8. Salvar Resposta
function salvarResposta(resposta) {
    respostasUsuario.push(resposta);
    indiceAtual++;
    
    if (indiceAtual < perguntas.length) {
        mostrarPergunta();
    } else {
        finalizarQuiz();
    }
}

// 9. Finalizar Quiz e gerar Plano
function finalizarQuiz() {
    quizContainer.style.display = 'none';
    conteudoPrincipal.style.display = 'block';

    const titulo = document.querySelector("#conteudo-principal h1");
    const divResultados = document.getElementById("plano-recuperado"); // Usando o ID correto para exibição

    const objetivo = respostasUsuario[0];
    const nivel = respostasUsuario[1];
    const desafio = respostasUsuario[2];
    const tempo = respostasUsuario[3];
    const estilo = respostasUsuario[4];

    titulo.textContent = "Seu Plano de Estudo Personalizado está pronto!";

    let plano = `
        <div style="background: #f8f9fa; padding: 25px; border-radius: 15px; border-left: 5px solid #28a745; margin-top: 20px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); text-align: left;">
            <h3 style="margin-top: 0;">Resumo do seu Perfil:</h3>
            <p>🎯 <strong>Objetivo:</strong> ${objetivo}</p>
            <p>⏱️ <strong>Meta diária:</strong> ${tempo}</p>
            <hr>
            <h4>Sua jornada personalizada:</h4>
            <ul style="list-style: none; padding: 0;">
                <li style="margin-bottom: 10px;">✅ ${guiaPersonalizacao[objetivo]}</li>
                <li style="margin-bottom: 10px;">📈 ${guiaPersonalizacao[nivel]}</li>
                <li style="margin-bottom: 10px;">🧠 ${guiaPersonalizacao[desafio]}</li>
                <li style="margin-bottom: 10px;">⏳ ${guiaPersonalizacao[tempo]}</li>
                <li style="margin-bottom: 10px;">🚀 ${guiaPersonalizacao[estilo]}</li>
            </ul>
        </div>
    `;

    localStorage.setItem('planoFinal', plano);
    localStorage.setItem('nivelUsuario', nivelPorResposta[nivel] || 'facil');
    divResultados.innerHTML = plano;

    const btnLogin = document.getElementById('btn-login');
    if (btnLogin) {
        btnLogin.style.display = 'block';
        btnLogin.style.margin = '20px auto';
    }
}

// 10. LOGICA DE LOGIN E SALVAMENTO NO FIREBASE
document.getElementById('btn-login').addEventListener('click', () => {
    window.signInWithPopup(window.auth, window.provider)
        .then(async (result) => { 
            const user = result.user;
            const planoParaSalvar = localStorage.getItem('planoFinal');
            const nivelParaSalvar = localStorage.getItem('nivelUsuario') || 'facil';

            await window.setDoc(window.doc(window.db, "usuarios", user.uid), {
                nome: user.displayName,
                email: user.email,
                planoestudo: planoParaSalvar,
                nivel: nivelParaSalvar,
                dataCriacao: new Date()
            });

            window.location.href = "pages/lessons.html";
        })
        .catch((error) => {
            console.error("Erro:", error);
            alert("Erro ao salvar dados.");
        });
});