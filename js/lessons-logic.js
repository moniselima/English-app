import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getAuth, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
import { getFirestore, doc, getDoc } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

// 1. CONFIGURAÇÃO FIREBASE
const firebaseConfig = {
    apiKey: "AIzaSyCsSj2jMqhVEI1NASnWpdOMcm9BPQcsgqQ",
    authDomain: "englishwebsite-a31a8.firebaseapp.com",
    projectId: "englishwebsite-a31a8",
    storageBucket: "englishwebsite-a31a8.firebasestorage.app",
    messagingSenderId: "923882420007",
    appId: "1:923882420007:web:31c72110d6a8947ed5db02"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// =========================================================================
// BANCO DE DADOS DE QUESTÕES ORGANIZADO POR NÍVEL E UNIDADE
// =========================================================================
const bancoExercicios = {
    facil: {
        "1": [
            { pergunta: "Complete a frase: 'Hello! My name ____ John.'", opcoes: ["am", "is", "are", "be"], correta: "is", explicacao: "We use 'is' for the third person singular (My name = it)." },
            { pergunta: "Qual é a resposta mais adequada para a pergunta: 'How are you?'", opcoes: ["I am 25 years old.", "I am fine, thank you.", "I am from Brazil.", "Nice to meet you."], correta: "I am fine, thank you.", explicacao: "'I am fine, thank you' (I'm doing well, thank you) is the standard polite response to inquire about someone's well-being." },
            { pergunta: "Se você encontra alguém às 8:00 da manhã, qual cumprimento deve usar?", opcoes: ["Good afternoon", "Good evening", "Good morning", "Good night"], correta: "Good morning", explicacao: "'Good morning' is used from dawn until noon (12:00 PM)." },
            { pergunta: "Como se diz 'Prazer em conhecer você' em inglês?", opcoes: ["See you later", "Goodbye", "Nice to meet you", "What's up"], correta: "Nice to meet you", explicacao: "'Nice to meet you' is the standard, polite phrase used when meeting someone for the first time." },
            { pergunta: "Complete o diálogo:\nMary: 'Goodbye, Peter!'\nPeter: '________!'", opcoes: ["Hello", "See you later", "Welcome", "Hi"], correta: "See you later", explicacao: "'See you later' means 'Até logo', which perfectly fits a farewell conversation." },
            { pergunta: "Como você pergunta o nome de alguém de forma educada?", opcoes: ["How are you?", "What is your name?", "Where are you from?", "Goodbye."], correta: "What is your name?", explicacao: "'What is your name?' is the direct and standard grammatical structure to ask someone's name." },
            { pergunta: "Complete a frase: 'Nice to meet you.' — 'Nice to meet you, ________.'", opcoes: ["too", "two", "to", "thank"], correta: "too", explicacao: "We use 'too' at the end of a sentence to mean 'also' or 'as well' in polite exchanges." },
            { pergunta: "Qual opção abaixo é uma despedida informal?", opcoes: ["Hello", "Bye-bye", "Good morning", "Welcome"], correta: "Bye-bye", explicacao: "'Bye-bye' is a simple, friendly, and informal way to say goodbye to friends or family." },
            { pergunta: "Complete a frase: 'Where ____ you from?'", opcoes: ["am", "is", "are", "be"], correta: "are", explicacao: "In the present tense, the verb 'to be' conjugated for the pronoun 'you' is always 'are'." },
            { pergunta: "Como se diz 'De onde você é?' em inglês?", opcoes: ["Who are you?", "Where are you from?", "How old are you?", "What do you do?"], correta: "Where are you from?", explicacao: "'Where are you from?' is the specific question used to ask about someone's origin, city, or nationality." }
        ],
        "2": [], "3": [], "4": [], "5": [], "6": [], "7": [] // Espaços reservados para você colar as próximas unidades fáceis!
    },
    intermediario: {
        "4": [
            { pergunta: "Look at those black clouds! It ________ rain.", opcoes: ["will", "is going to", "goes to", "shall"], correta: "is going to", explicacao: "We use 'be going to' when making predictions based on clear, present physical evidence (the black clouds)." },
            { pergunta: "The phone is ringing. I ________ answer it!", opcoes: ["will", "am going to", "go to", "answering"], correta: "will", explicacao: "We use 'will' for instant, spontaneous decisions made at the exact moment of speaking." },
            { pergunta: "Next month, they ________ buy a new house. They already saved the money.", opcoes: ["will", "are going to", "buying", "are will"], correta: "are going to", explicacao: "'Be going to' is used to express prior plans, intentions, or structured decisions made before speaking." },
            { pergunta: "What is the negative contraction of 'will'?", opcoes: ["Willn't", "Won't", "Weren't", "Don't"], correta: "Won't", explicacao: "'Won't' is the unique and correct short contraction for 'will not'." },
            { pergunta: "I promise I ________ tell anyone your secret.", opcoes: ["won't", "am not going to", "not will", "don't"], correta: "won't", explicacao: "Promises and assurances are traditionally expressed using 'will' or 'won't' (will not)." },
            { pergunta: "We ________ travel to Florida next week. We bought the tickets last month.", opcoes: ["will", "are going to", "will be", "going to"], correta: "are going to", explicacao: "Since the tickets are already bought, this is a fixed future arrangement, requiring 'be going to'." },
            { pergunta: "I think humans ________ live on Mars one day.", opcoes: ["are going to", "will", "will to", "going to"], correta: "will", explicacao: "We use 'will' for predictions based on personal opinions, beliefs, or speculation without definitive present proof." },
            { pergunta: "Don't worry, I ________ help you with those heavy bags.", opcoes: ["am going to", "will", "helping", "go to"], correta: "will", explicacao: "'Will' is used to make immediate offers of help or voluntary assistance to someone." },
            { pergunta: "Which sentence is grammatically correct?", opcoes: ["She going to start college.", "She is going to start college.", "She will going to start college.", "She is go to start college."], correta: "She is going to start college.", explicacao: "The correct future structure requires Subject + verb 'to be' (is) + going to + base verb." },
            { pergunta: "The train ________ leave at 9:00 PM tonight, according to the schedule.", opcoes: ["is going to", "will", "leaves", "leaving"], correta: "leaves", explicacao: "We use the Simple Present tense for official scheduled events, timetables, or public transport programs in the future." }
        ],
        "1": [], "2": [], "3": [], "5": [], "6": [], "7": []
    },
    dificil: {
        "1": [
            { pergunta: "If I ________ harder, I would have passed the exam last week.", opcoes: ["studied", "had studied", "would study", "have studied"], correta: "had studied", explicacao: "The Third Conditional structure requires 'If + Past Perfect (had studied)' to express a hypothetical past action." },
            { pergunta: "If you hadn't missed the bus, you ________ late for the meeting right now.", opcoes: ["wouldn't be", "won't be", "wouldn't have been", "aren't"], correta: "wouldn't be", explicacao: "This is a Mixed Conditional: a counterfactual past condition (hadn't missed) having an impact on the ongoing present situation (right now)." },
            { pergunta: "I wish I ________ that car last year. It has many problems.", opcoes: ["bought", "had bought", "would buy", "have bought"], correta: "had bought", explicacao: "After 'I wish', we use the Past Perfect (had + participle) to express a deep regret about a past action." },
            { pergunta: "________ you need any assistance, do not hesitate to contact us.", opcoes: ["Should", "Had", "Were", "Would"], correta: "Should", explicacao: "This is a formal inversion of the First Conditional. 'Should you need' replaces and means exactly the same as 'If you need'." },
            { pergunta: "If they had built the bridge, the traffic ________ better today.", opcoes: ["would be", "would have been", "will be", "had been"], correta: "would be", explicacao: "Another Mixed Conditional connecting a past hypothesis (had built) to an ongoing hypothetical state in the present (today)." },
            { pergunta: "If I ________ a lot of money, I would buy that luxury island.", opcoes: ["win", "won", "had won", "would win"], correta: "won", explicacao: "The Second Conditional uses 'If + Past Simple' to discuss highly unlikely or imaginary situations in the present or future." },
            { pergunta: "________ I known about the traffic, I would have taken the subway.", opcoes: ["Had", "Should", "Were", "Would"], correta: "Had", explicacao: "This is a formal inversion of the Third Conditional. 'Had I known' acts as a direct substitute for 'If I had known'." },
            { pergunta: "Providing that you ________ your goals, you will get a bonus.", opcoes: ["achieved", "achieve", "would achieve", "had achieved"], correta: "achieve", explicacao: "'Providing that' introduces a real, highly possible condition (First Conditional), which strictly requires the present tense." },
            { pergunta: "Choose the sentence that represents a Mixed Conditional:", opcoes: ["If I had studied, I would pass the test tomorrow.", "If I study, I will pass the test.", "If I studied, I would pass the test.", "If I had studied, I would have passed the test."], correta: "If I had studied, I would pass the test tomorrow.", explicacao: "This correctly links a past action hypothesis (had studied) directly to a future/present consequence (would pass tomorrow)." },
            { pergunta: "What does 'Unless' mean in: 'Unless it rains, we will have a picnic.'?", opcoes: ["Se chover...", "A menos que chova...", "Porque choveu...", "Quando chover..."], correta: "A menos que chova...", explicacao: "'Unless' introduces a negative exception condition, meaning 'except if' or 'if... not'." }
        ],
        "2": [], "3": [], "4": [], "5": [], "6": [], "7": []
    }
};

// 3. LÓGICA PRINCIPAL DA TRILHA E SELEÇÃO DE PÁGINAS
onAuthStateChanged(auth, async (user) => {
    const containerPlano = document.getElementById('plano-recuperado');
    const nomeExibicao = document.getElementById('nome-usuario');
    const listaAulas = document.getElementById('lista-aulas');
    const containerExercicios = document.getElementById('container-exercicios');

    // Se estiver na página de exercícios, renderiza com base no nível salvo
    if (containerExercicios) {
        const idUnidade = localStorage.getItem('licaoAtualId') || "1";
        const nivelSalvo = localStorage.getItem('nivelUsuario') || "facil";
        renderizarQuestoes(containerExercicios, idUnidade, nivelSalvo);
        return; 
    }

    if (user) {
        if (nomeExibicao) {
            nomeExibicao.innerText = `Olá, ${user.displayName || 'Estudante'}`;
        }
        
        try {
            const docRef = doc(db, "usuarios", user.uid);
            const docSnap = await getDoc(docRef);

            if (docSnap.exists()) {
                const dados = docSnap.data();
                const nivelReal = (dados.nivel || 'facil').toLowerCase();
                localStorage.setItem('nivelUsuario', nivelReal);

                if (containerPlano) {
                    let nivelFormatado = nivelReal === "facil" ? "FÁCIL" : nivelReal.toUpperCase();
                    containerPlano.innerHTML = `
                        <div class="plano-estilo-container" style="margin-bottom: 30px;">
                            <h2 style="text-align:center; color: #4B4B4B; font-family: 'Nunito', sans-serif;">Seu Nível Atual: ${nivelFormatado}</h2>
                        </div>
                    `;
                }
                
                if (listaAulas) {
                    listaAulas.style.display = 'flex';
                    listaAulas.innerHTML = ""; 

                    const trilhaAulas = [
                        { id: 1, titulo: "Intro" },
                        { id: 2, titulo: "Alfabeto" },
                        { id: 3, titulo: "Cores" },
                        { id: 4, titulo: "Números" },
                        { id: 5, titulo: "Família" },
                        { id: 6, titulo: "Verbos" },
                        { id: 7, titulo: "Viagem" }
                    ];

                    const divTrilha = document.createElement('div');
                    divTrilha.className = 'trilha-container';

                    trilhaAulas.forEach((aula, index) => {
                        const botaoAula = document.createElement('button');
                        botaoAula.className = 'unidade-aula-pixel'; 
                        
                        botaoAula.innerHTML = `
                            <div class="star-shape">
                                <span class="star-icon" style="font-size: 1.5rem; font-weight: bold; color: #fff;">${index + 1}</span>
                            </div>
                            <span class="legenda-aula">${aula.titulo}</span>
                        `;
                        
                        botaoAula.onclick = () => {
                            localStorage.setItem('licaoAtualId', aula.id);
                            localStorage.setItem('licaoAtualTitulo', aula.titulo);
                            window.location.href = "exercises.html";
                        };

                        divTrilha.appendChild(botaoAula);
                    });

                    listaAulas.appendChild(divTrilha);
                }
            }
        } catch (error) {
            console.error("Erro ao carregar dados:", error);
        }
    } else {
        if (!window.location.pathname.includes("index.html") && !containerExercicios) {
            window.location.replace("../index.html"); 
        }
    }
});

// 4. FUNÇÃO PARA GERAR OS EXERCÍCIOS BONITOS (AMARELO CLARO E FONTE ELEGANTE)
function renderizarQuestoes(container, unidadeId, nivel) {
    const licaoTitulo = localStorage.getItem('licaoAtualTitulo') || "Introdução";
    
    const nivelData = bancoExercicios[nivel] || bancoExercicios.facil;
    const questoes = nivelData[unidadeId] || [];
    
    if (questoes.length === 0) {
        container.innerHTML = `
            <div id="quiz-container" style="background: white; padding: 30px; border-radius: 20px; box-shadow: 0 6px 20px rgba(0,0,0,0.06); max-width: 650px; width: 100%; font-family: 'Nunito', sans-serif; text-align:center;">
                <h2 style="color:#4B4B4B;">Unidade ${unidadeId}: ${licaoTitulo}</h2>
                <p style="color:#777; margin: 20px 0;">No questions added for Unit ${unidadeId} in level ${nivel.toUpperCase()} yet!</p>
                <button style="padding: 15px; background: #FFCA1A; color: white; border: none; border-radius: 16px; font-size: 1.1rem; font-weight: 800; cursor: pointer;" onclick="window.location.href='lessons.html'">VOLTAR À TRILHA</button>
            </div>
        `;
        return;
    }
    
    let html = `
        <div id="quiz-container" style="background: white; padding: 30px; border-radius: 20px; box-shadow: 0 6px 20px rgba(0,0,0,0.06); max-width: 650px; width: 100%; font-family: 'Nunito', 'Segoe UI', sans-serif;">
            <h2 style="margin-bottom: 5px; color: #3C3C3C; text-align: center; font-weight: 800; font-size: 1.6rem;">Unidade ${unidadeId}: ${licaoTitulo}</h2>
            <p style="text-align: center; color: #A0A0A0; font-size: 0.9rem; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 20px;">Nível ${nivel.toUpperCase()}</p>
            <hr style="border: 0; border-top: 2px solid #F1F1F1; margin-bottom: 25px;">
    `;

    questoes.forEach((item, index) => {
        html += `
            <div class="pergunta-box" style="margin-bottom: 25px; background: #FFFDF0; padding: 22px; border-radius: 16px; border: 2px solid #FFF3B3;">
                <p style="font-size: 1.25rem; margin-bottom: 18px; color: #4B4B4B; font-weight: 700; line-height: 1.4; white-space: pre-line;">
                    ${index + 1}. ${item.pergunta}
                </p>
                <div class="opcoes-lista" style="display: flex; flex-direction: column; gap: 12px;">
                    ${item.opcoes.map(opt => `
                        <button class="opcao-btn" 
                                style="padding: 14px 20px; border: 2px solid #E5E5E5; border-radius: 14px; background: white; cursor: pointer; font-size: 1.05rem; font-weight: 700; color: #4B4B4B; text-align: left; transition: all 0.15s ease; font-family: inherit; box-shadow: 0 3px 0 #E5E5E5;"
                                onclick="verificarResposta(this, '${opt}', '${item.correta}', '${item.explicacao.replace(/'/g, "\\'")}')">${opt}</button>
                    `).join('')}
                </div>
                
                <div class="explicacao-box" style="display: none; margin-top: 20px; padding: 15px; border-radius: 12px; font-size: 0.95rem; line-height: 1.5; font-weight: 600;"></div>
            </div>
        `;
    });

    html += `
        <button id="btn-voltar-trilha" 
                style="margin-top: 15px; width: 100%; padding: 16px; background: #FFCA1A; color: white; border: none; border-radius: 16px; font-size: 1.1rem; font-weight: 800; cursor: pointer; box-shadow: 0 4px 0 #D9A800; transition: transform 0.1s;"
                onclick="window.location.href='lessons.html'">VOLTAR À TRILHA</button>
    </div>`;
    
    container.innerHTML = html;
}

// 5. VERIFICAÇÃO DE RESPOSTAS COM EXPLICADOR AUTOMÁTICO / MANUAL
window.verificarResposta = (btn, escolhida, correta, explicacaoTexto) => {
    const listaBotoes = btn.parentElement.querySelectorAll('.opcao-btn');
    const boxExplicacao = btn.parentElement.parentElement.querySelector('.explicacao-box');
    
    listaBotoes.forEach(b => b.disabled = true);

    if (escolhida === correta) {
        // Estilo Verde de Sucesso
        btn.style.backgroundColor = "#D7FFB7";
        btn.style.borderColor = "#58CC02";
        btn.style.color = "#58CC02";
        btn.style.boxShadow = "0 3px 0 #46A302";

        // Cria botão para pedir explicação se quiser saber mais
        boxExplicacao.style.background = "#EBF7FF";
        boxExplicacao.style.border = "1px solid #BFE3FF";
        boxExplicacao.style.color = "#1877F2";
        boxExplicacao.innerHTML = `
            <span style="cursor:pointer; display: inline-block; text-decoration: underline;" 
                  onclick="this.parentElement.innerHTML='💡 <strong>Explanation:</strong> ${explicacaoTexto}'">
                  ✨ Excellent! Want to understand why? Click here.
            </span>
        `;
        boxExplicacao.style.display = "block";
    } else {
        // Estilo Vermelho de Erro
        btn.style.backgroundColor = "#F7D7D7";
        btn.style.borderColor = "#EA2B2B";
        btn.style.color = "#EA2B2B";
        btn.style.boxShadow = "0 3px 0 #B81D1D";
        
        // Destaca o botão certo em verde suave
        listaBotoes.forEach(b => {
            if (b.innerText === correta) {
                b.style.borderColor = "#58CC02";
                b.style.color = "#58CC02";
                b.style.boxShadow = "0 3px 0 #46A302";
            }
        });

        // Mostra a estrela (⭐) e a resposta explicada obrigatoriamente
        boxExplicacao.style.background = "#FFF0F0";
        boxExplicacao.style.border = "1px solid #FFD1D1";
        boxExplicacao.style.color = "#EA2B2B";
        boxExplicacao.innerHTML = `⭐ <strong>Correct answer: ${correta}</strong><br><span style="color:#555; display:block; margin-top:5px;">💡 <strong>Why?</strong> ${explicacaoTexto}</span>`;
        boxExplicacao.style.display = "block";
    }
};

// 6. LÓGICA DO BOTÃO SAIR
const btnSair = document.getElementById('btn-sair');
if (btnSair) {
    btnSair.addEventListener('click', async () => {
        try {
            await signOut(auth);
            window.location.replace("../index.html");
        } catch (error) {
            console.error("Erro ao sair:", error);
        }
    });
}