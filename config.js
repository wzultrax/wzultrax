/* ============================================================
   Natal Encantado — configurações da loja
   Preencha quando estiver pronto. Deixe vazio para desativar.
   ============================================================ */
const CONFIG = {
  // Endereço definitivo da loja, quando o domínio estiver configurado
  siteUrl: "",

  // WhatsApp da loja, só números com DDI+DDD: "5511999999999"
  // (94) 9252-1555 → 55 + 94 + 92521555
  // Atenção: celular no Brasil tem 9 dígitos (9XXXX-XXXX).
  // Se o número for (94) 99252-1555, use "5594992521555".
  whatsapp: "559492521555",

  // Chave PIX que será usada na cobrança real (CPF/CNPJ, e-mail, telefone ou chave aleatória)
  pixKey: "",
  // Nome e cidade do recebedor exibidos no PIX (máx. 25 e 15 caracteres)
  pixName: "NATAL ENCANTADO",
  pixCity: "SAO PAULO",

  // Gateway de pagamento: "mercadopago", "stripe", "pagseguro"...
  // Sem gateway configurado, o cartão fica indisponível e o pedido pode ser
  // combinado pelo WhatsApp.
  gateway: "",
  // Chave pública do gateway (a chave secreta NUNCA deve ficar no site)
  gatewayPublicKey: "",

  // E-mail de contato exibido no rodapé
  email: "contato@natalencantado.com.br",
  // Redes sociais (deixe vazio para ocultar)
  instagram: "",
  facebook: "",
};
