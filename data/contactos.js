// ============================================
// SAYUMA — Informações de Contacto
// ============================================

const contactosInfo = {
  telefone: "",
  whatsapp: "",
  email: "",
  instagram: "",
  facebook: "",
  tiktok: "",
  localizacao: "Angola",
  endereco: "",
  horario: ""
};

function mensagemWhatsAppProduto(produto) {
  return `Olá! Tenho interesse no produto SAYUMA: ${produto.nome} (Ref: ${produto.referencia}). Gostaria de saber mais sobre disponibilidade e tamanhos.`;
}

function linkWhatsApp(mensagem) {
  const msg = mensagem || "Olá! Gostaria de obter mais informações sobre os produtos SAYUMA.";
  if (!contactosInfo.whatsapp) return "#";
  return `https://wa.me/${contactosInfo.whatsapp}?text=${encodeURIComponent(msg)}`;
}
