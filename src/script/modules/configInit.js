export function getGameConfig() {
  const jogadores = JSON.parse(localStorage.getItem("jogadores") || "[]");
  const configuracoes = JSON.parse(localStorage.getItem("configuracoes") || "[]");
  return { jogadores, configuracoes };
}

export default function initGame() {
  const inputsConfig = Array.from(document.querySelectorAll("input"));
  const textarea = document.querySelector("textarea");
  const enviarDados = document.querySelector(".inicio");

  function salvarConfig(event) {
    event.preventDefault();

    const jogadores = textarea.value
      .split("\n")
      .map((jogador) => jogador.trim())
      .filter(Boolean);

    const configJogo = inputsConfig.map((config) => {
      if (config.type === "checkbox") {
        return config.checked;
      }
      return config.value;
    });

    localStorage.setItem("jogadores", JSON.stringify(jogadores));
    localStorage.setItem("configuracoes", JSON.stringify(configJogo));
    window.location.href = "jogo.html";
  }

  if (enviarDados) {
    enviarDados.addEventListener("click", salvarConfig);
  }
}
