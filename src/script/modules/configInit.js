export default function initGame() {
  const inputsConfig = Array.from(document.querySelectorAll("input"));
  const textarea = document.querySelector("textarea");
  const enviarDados = document.querySelector(".inicio");

  function salvarConfig() {
    //salvar jogadores
    let jogadores = [];
    const formatJogadores = textarea.value.split("\n");
    formatJogadores.forEach((jogador) => {
      jogadores.push(jogador);
    });
    //configurações
    let configJogo = [];
    inputsConfig.forEach((config) => {
      if (config.type == "checkbox") {
        configJogo.push(config.checked);
      } else {
        configJogo.push(config.value);
      }
    });
    const configGeral = {
      jogadores: jogadores,
      configuracoes: configJogo
    }
    localStorage.setItem("jogadores", jogadores);
    localStorage.setItem("configuracoes", configJogo);
    window.location.href = "jogo.html";
    return configGeral
  }
  enviarDados.addEventListener("click", salvarConfig);
}
