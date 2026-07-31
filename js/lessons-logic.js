import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getAuth, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
import { getFirestore, doc, getDoc } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";
import { bancoQuestoes } from "./database.js";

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

// 4. RENDERIZAÇÃO DOS EXERCÍCIOS
const LETRAS = ["A", "B", "C", "D"];

function criarBotaoVoltar(texto) {
    const botao = document.createElement('button');
    botao.id = 'btn-voltar-trilha';
    botao.textContent = texto;
    botao.style.cssText = "margin-top: 15px; width: 100%; padding: 16px; background: #FFCA1A; color: white; border: none; border-radius: 16px; font-size: 1.1rem; font-weight: 800; cursor: pointer; box-shadow: 0 4px 0 #D9A800;";
    botao.addEventListener('click', () => { window.location.href = "lessons.html"; });
    return botao;
}

function renderizarQuestoes(container, unidadeId, nivel) {
    const nivelData = bancoQuestoes[nivel] || bancoQuestoes.facil;
    const unidade = nivelData[`unidade${unidadeId}`];
    const questoes = unidade ? unidade.questoes : [];
    const licaoTitulo = unidade ? unidade.titulo : `Unidade ${unidadeId}: ${localStorage.getItem('licaoAtualTitulo') || "Introdução"}`;

    const quiz = document.createElement('div');
    quiz.id = 'quiz-container';
    quiz.style.cssText = "background: white; padding: 30px; border-radius: 20px; box-shadow: 0 6px 20px rgba(0,0,0,0.06); max-width: 650px; width: 100%; font-family: 'Nunito', 'Segoe UI', sans-serif;";

    const titulo = document.createElement('h2');
    titulo.textContent = licaoTitulo;
    titulo.style.cssText = "margin-bottom: 5px; color: #3C3C3C; text-align: center; font-weight: 800; font-size: 1.6rem;";
    quiz.appendChild(titulo);

    const subtitulo = document.createElement('p');
    subtitulo.textContent = `Nível ${nivel.toUpperCase()}`;
    subtitulo.style.cssText = "text-align: center; color: #A0A0A0; font-size: 0.9rem; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 20px;";
    quiz.appendChild(subtitulo);

    container.innerHTML = "";

    if (questoes.length === 0) {
        quiz.style.textAlign = "center";
        const aviso = document.createElement('p');
        aviso.textContent = `Nenhuma questão cadastrada para a unidade ${unidadeId} no nível ${nivel.toUpperCase()} ainda!`;
        aviso.style.cssText = "color:#777; margin: 20px 0;";
        quiz.appendChild(aviso);
        quiz.appendChild(criarBotaoVoltar("VOLTAR À TRILHA"));
        container.appendChild(quiz);
        return;
    }

    const separador = document.createElement('hr');
    separador.style.cssText = "border: 0; border-top: 2px solid #F1F1F1; margin-bottom: 25px;";
    quiz.appendChild(separador);

    questoes.forEach((item, index) => {
        const correta = item.opcoes[LETRAS.indexOf(item.correta)];

        const box = document.createElement('div');
        box.className = 'pergunta-box';
        box.style.cssText = "margin-bottom: 25px; background: #FFFDF0; padding: 22px; border-radius: 16px; border: 2px solid #FFF3B3;";

        const enunciado = document.createElement('p');
        enunciado.textContent = `${index + 1}. ${item.pergunta}`;
        enunciado.style.cssText = "font-size: 1.25rem; margin-bottom: 18px; color: #4B4B4B; font-weight: 700; line-height: 1.4; white-space: pre-line;";
        box.appendChild(enunciado);

        const listaOpcoes = document.createElement('div');
        listaOpcoes.className = 'opcoes-lista';
        listaOpcoes.style.cssText = "display: flex; flex-direction: column; gap: 12px;";

        const boxExplicacao = document.createElement('div');
        boxExplicacao.className = 'explicacao-box';
        boxExplicacao.style.cssText = "display: none; margin-top: 20px; padding: 15px; border-radius: 12px; font-size: 0.95rem; line-height: 1.5; font-weight: 600;";

        item.opcoes.forEach(opcao => {
            const botao = document.createElement('button');
            botao.className = 'opcao-btn';
            botao.textContent = opcao;
            botao.style.cssText = "padding: 14px 20px; border: 2px solid #E5E5E5; border-radius: 14px; background: white; cursor: pointer; font-size: 1.05rem; font-weight: 700; color: #4B4B4B; text-align: left; transition: all 0.15s ease; font-family: inherit; box-shadow: 0 3px 0 #E5E5E5;";
            botao.addEventListener('click', () => {
                verificarResposta(botao, opcao, correta, item.explicacao, listaOpcoes, boxExplicacao);
            });
            listaOpcoes.appendChild(botao);
        });

        box.appendChild(listaOpcoes);
        box.appendChild(boxExplicacao);
        quiz.appendChild(box);
    });

    quiz.appendChild(criarBotaoVoltar("VOLTAR À TRILHA"));
    container.appendChild(quiz);
}

// 5. VERIFICAÇÃO DE RESPOSTAS COM EXPLICADOR AUTOMÁTICO / MANUAL
function verificarResposta(btn, escolhida, correta, explicacaoTexto, listaOpcoes, boxExplicacao) {
    const listaBotoes = listaOpcoes.querySelectorAll('.opcao-btn');
    listaBotoes.forEach(b => b.disabled = true);

    boxExplicacao.innerHTML = "";

    if (escolhida === correta) {
        btn.style.backgroundColor = "#D7FFB7";
        btn.style.borderColor = "#58CC02";
        btn.style.color = "#58CC02";
        btn.style.boxShadow = "0 3px 0 #46A302";

        boxExplicacao.style.background = "#EBF7FF";
        boxExplicacao.style.border = "1px solid #BFE3FF";
        boxExplicacao.style.color = "#1877F2";

        const link = document.createElement('span');
        link.textContent = "✨ Excellent! Quer entender o porquê? Clique aqui.";
        link.style.cssText = "cursor: pointer; display: inline-block; text-decoration: underline;";
        link.addEventListener('click', () => {
            boxExplicacao.textContent = `💡 ${explicacaoTexto}`;
        });
        boxExplicacao.appendChild(link);
    } else {
        btn.style.backgroundColor = "#F7D7D7";
        btn.style.borderColor = "#EA2B2B";
        btn.style.color = "#EA2B2B";
        btn.style.boxShadow = "0 3px 0 #B81D1D";

        listaBotoes.forEach(b => {
            if (b.textContent === correta) {
                b.style.borderColor = "#58CC02";
                b.style.color = "#58CC02";
                b.style.boxShadow = "0 3px 0 #46A302";
            }
        });

        boxExplicacao.style.background = "#FFF0F0";
        boxExplicacao.style.border = "1px solid #FFD1D1";
        boxExplicacao.style.color = "#EA2B2B";

        const resposta = document.createElement('strong');
        resposta.textContent = `⭐ Resposta correta: ${correta}`;
        const explicacao = document.createElement('span');
        explicacao.textContent = `💡 ${explicacaoTexto}`;
        explicacao.style.cssText = "color:#555; display:block; margin-top:5px;";
        boxExplicacao.appendChild(resposta);
        boxExplicacao.appendChild(explicacao);
    }

    boxExplicacao.style.display = "block";
}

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