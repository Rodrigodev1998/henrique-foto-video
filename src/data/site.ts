// Dados do site. Troque os valores marcados com TODO pelos dados reais do Henrique.
export const site = {
  name: "Henrique Foto e Vídeo",
  tagline: "Foto e vídeo espontâneos, que eternizam a sua história.",
  instagram: "henriquefotoevideo",
  email: "contato@henriquefotoevideo.com.br",
  // TODO: número real, só dígitos com DDI+DDD (ex: 5511999999999)
  whatsapp: "5500000000000",
  // TODO: cidade/região
  city: "Sua cidade e região",
};

export const whatsappLink = (msg = "Olá, Henrique! Vi o seu portfólio e gostaria de um orçamento.") =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}`;

export const services = [
  { title: "Família", text: "Ensaios acolhedores que registram o afeto real entre quem você ama." },
  { title: "Crianças", text: "Acompanhamento dos primeiros anos, com leveza e muita brincadeira." },
  { title: "Gestante", text: "Ensaios delicados para eternizar a espera mais especial da vida." },
  { title: "Formatura", text: "Cobertura da cerimônia, da festa e dos retratos da sua conquista." },
];
