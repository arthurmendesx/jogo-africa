import { getGameConfig } from "./configInit.js";

export function getBuilder() {
    const listaPalavras = JSON.parse(localStorage.getItem("palavras") || "[]");
    return { listaPalavras }
}

export default function initBuilder() {
    const proximo = document.querySelector('.Proximo');
    const voltar = document.querySelector('.voltar');
    const iniciarGame = document.querySelector('.iniciarJogo');
    iniciarGame.style.display = 'none';
    const wordList = [];
    const { jogadores, configuracoes } = getGameConfig();
    const npalavras = document.querySelector('.npalavras');
    const palavrasJogador = document.getElementById('palavras-jogadores');

    let contagemJogadores = 0;
    function atualizarInterface() {
        if (contagemJogadores < jogadores.length) {
            npalavras.innerHTML = `<h2>${jogadores[contagemJogadores]}, escolha ${configuracoes[1]} palavras</h2>`;
        }
    }
    atualizarInterface();

    function proxJogador() {
        const palavrasArray = palavrasJogador.value.split("\n").filter(p => p.trim() !== "");
        palavrasArray.forEach((w) => {
            wordList.push(w);
        })
        console.log(wordList);
        palavrasJogador.value = "";
        contagemJogadores++;
        if (contagemJogadores < jogadores.length) {
            atualizarInterface();
        } else {
            npalavras.innerHTML = `<h2>Todos os jogadores cadastrados!</h2>`;
            palavrasJogador.style.display = 'none';
            voltar.style.display = 'none';
            proximo.style.display = 'none';
            iniciarGame.style.display = '';
            proximo.removeEventListener('click', proxJogador);
            function iniciarJogo() {
                localStorage.setItem("palavras", JSON.stringify(wordList));
                window.location.href = "runJogo.html";

            }
            iniciarGame.addEventListener('click', iniciarJogo);

        }
    }

    proximo.addEventListener('click', proxJogador);

    function resetGame() {
        localStorage.clear();
        window.location.href = "index.html";
    }
    voltar.addEventListener('click', resetGame);
}