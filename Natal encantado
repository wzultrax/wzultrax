# Natal Encantado

Loja virtual estática de decoração e presentes de Natal.

SPA em HTML, CSS e JavaScript puro, com roteamento por hash, catálogo, busca,
filtros, favoritos, sacola persistente e checkout em três etapas.

## Rodar localmente

```bash
python3 -m http.server 8090
```

Abra http://localhost:8090

## Estrutura

- `index.html` — shell da loja (header, sacola, checkout, rodapé)
- `style.css` — identidade visual e responsividade
- `data.js` — catálogo de produtos e categorias
- `app.js` — rotas, busca, filtros, produto, sacola, checkout e PIX
- `config.js` — WhatsApp, PIX, gateway, e-mail e redes sociais
- `assets/` — imagens em WebP (900px e 480px), ícones da marca
- `assets/vendor/qrcode.js` — gerador de QR Code (MIT, Kazuhiko Arase)

## Configuração (`config.js`)

| Campo | O que faz |
|---|---|
| `whatsapp` | Número com DDI+DDD, só dígitos: `"559492521555"`. Habilita o botão flutuante, o link do rodapé e o envio do pedido. |
| `pixKey` | Chave PIX do recebedor (CPF/CNPJ, e-mail, telefone ou aleatória). Sem ela, o PIX fica desabilitado no checkout. |
| `pixName` / `pixCity` | Nome (máx. 25) e cidade (máx. 15) exibidos no BR Code. |
| `gateway` / `gatewayPublicKey` | Gateway de pagamento. Sem ambos, o cartão fica indisponível. |
| `email`, `instagram`, `facebook` | Contato e redes sociais no rodapé. |

> Celular no Brasil tem 9 dígitos. Confira se o WhatsApp da loja é
> `(94) 9252-1555` ou `(94) 99252-1555` antes de publicar.

## Pagamentos

- **PIX**: o código BR Code (EMV) é gerado no navegador com CRC16 e QR Code
  real quando `pixKey` está preenchida. A confirmação do pagamento é feita
  pela loja (não há verificação automática sem gateway/backend).
- **Cartão**: a interface existe, mas só deve ser habilitada com um gateway
  integrado. Um gateway exige cobrança em servidor (ou serverless) com chave
  secreta — nunca coloque a chave secreta no site.
- **WhatsApp**: o pedido pode ser enviado para a loja com itens, endereço,
  frete, desconto e total já preenchidos.

## Publicar no GitHub Pages

1. Crie um repositório no GitHub (pode ser público).
2. Envie estes arquivos para a branch `main`.
3. Em **Settings → Pages**, selecione **Deploy from a branch**, branch `main`,
   pasta `/ (root)`.
4. O site ficará em `https://<usuario>.github.io/<repositorio>/`.

Domínio próprio: veja `DOMINIO.md`.
