export default function initBuilder() {

}

const qtdPalavras = localStorage.getItem('configuracoes').split(',')[1];
const npalavras = document.querySelector('.npalavras').innerHTML = `<h3>${qtdPalavras} Palavras</h3>`;

const jogadorDaVez = document.querySelector('.jogadoratual');
const getJogadores = localStorage.getItem('jogadores').split(',');

console.log(qtdPalavras, getJogadores);



