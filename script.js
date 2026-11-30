// As 17 redações são criadas aqui. Depois, troque os títulos e descrições
// pelos dados reais. Você também pode adicionar um link ou texto em cada item.
const redacoes = Array.from({ length: 17 }, (_, indice) => ({
  numero: indice + 1,
  titulo: `Redação ${indice + 1}`,
  descricao: "Adicione aqui o título e, se quiser, um breve resumo."
}));

const lista = document.getElementById("lista-redacoes");

redacoes.forEach((redacao) => {
  const card = document.createElement("button");
  card.className = "redacao-card";
  card.type = "button";
  card.innerHTML = `<strong>${redacao.numero}. ${redacao.titulo}</strong><span>${redacao.descricao}</span>`;
  card.addEventListener("click", () => {
    alert(`${redacao.titulo}\n\nEdite o arquivo js/script.js para adicionar o conteúdo desta redação.`);
  });
  lista.appendChild(card);
});
