{
  const numeroWhatsapp = "5537991644589";
  const mensagemPadrao = "Oi, Laura! Gostaria de agendar um horário.";

  for (const link of document.querySelectorAll("a.whatsapp")) {
    const servico = link.dataset.servico;
    const mensagem = servico
      ? `Oi, Laura! Gostaria de agendar um horário para ${servico}.`
      : mensagemPadrao;
    link.href = `https://wa.me/${numeroWhatsapp}?text=${encodeURIComponent(mensagem)}`;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  }

  const hoje = String(new Date().getDay());
  for (const linha of document.querySelectorAll(".horarios tr")) {
    if (linha.dataset.dias.split(" ").includes(hoje)) linha.classList.add("hoje");
  }

  const observadorRevelar = new IntersectionObserver(
    (entradas) => {
      for (const entrada of entradas) {
        if (!entrada.isIntersecting) continue;
        entrada.target.classList.add("visivel");
        observadorRevelar.unobserve(entrada.target);
      }
    },
    { threshold: 0.15 },
  );

  document.documentElement.classList.add("animar");
  for (const elemento of document.querySelectorAll(".revelar")) {
    observadorRevelar.observe(elemento);
  }
}
