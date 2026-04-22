import { getBuilder } from "./builderGame.js";
import { getGameConfig } from "./configInit.js";

export default function initGame() {
    const { listaPalavras } = getBuilder();
    const shuffleArray = listaPalavras.sort(() => Math.random() - 0.5);
    console.log(shuffleArray)
    const { configuracoes } = getGameConfig();
    const palavraDaVez = document.querySelector('.palavra-da-vez');
    const timer = document.querySelector('.timer');
    const nextWord = document.querySelector('.next-word');
    const nextTeam = document.querySelector('.next-team');
    nextTeam.style.display = 'none';
    const qtdEquipes = parseInt(configuracoes[0]);
    function builderEquipe(nome, pontos){
        this.nome = nome;
        this.pontos = pontos;
    }
    /////////////////
    let contagemPalavra = 0;
    initTimer();
    function atualizarInterface() {
        if (contagemPalavra < listaPalavras.length) {
            palavraDaVez.innerHTML = `<h2>${listaPalavras[contagemPalavra]}</h2>`;
        }
    }
    atualizarInterface();

    function updateWord() {
        palavraDaVez.innerHTML = `<h2>${listaPalavras[contagemPalavra]}</h2>`
        contagemPalavra++;
        if (contagemPalavra < listaPalavras.length) {
            atualizarInterface();
        } else {
            endRound();
        }
    }
    nextWord.addEventListener('click', updateWord)
    function initTimer() {
        const tmp = setInterval(callback, 1000);
        let i = 0;
        function callback() {
            i++;
            localStorage.setItem("tempo", i)
            timer.innerHTML = `<h2>${i}s</h2>`;
            if (i >= 15) {
                clearInterval(tmp);
                endRound();
            }
        }
    }
    function endRound() {
        palavraDaVez.style.display = 'none';
        timer.style.display = 'none';
        nextWord.style.display = 'none';
        nextTeam.style.display = '';
    }
}