function mostrarCuriosidade() {
  const descricao = document.getElementById("descricao");

  // Altera o texto da introdução
  descricao.textContent = "💡 Curiosidade: os gregos e romanos usavam-na para treinar soldados, e Platão considerava a natação um sinal de educação.";
  
  // Muda o fundo suavemente
  document.body.style.backgroundColor = "#dceefb";
  
  // Dá destaque temporário ao texto
  descricao.style.transition = "all 0.5s";
  descricao.style.color = "#002d5a";
  descricao.style.fontWeight = "bold";
}
