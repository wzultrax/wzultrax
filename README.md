# Natal Encantado

Loja virtual estática de decoração e presentes de Natal.

## Rodar localmente

```bash
python3 -m http.server 8090
```

Abra http://localhost:8090

## Estrutura

- `index.html` — shell da loja
- `style.css` — identidade visual
- `data.js` — catálogo de produtos e categorias
- `app.js` — rotas, busca, filtros, produto, sacola e checkout
- `config.js` — WhatsApp, PIX, gateway e domínio
- `assets/` — imagens em WebP (900px e 480px) e ícones da marca

## Publicar no GitHub Pages

1. Crie um repositório no GitHub (pode ser público).
2. Envie estes arquivos para a branch `main`.
3. Em **Settings → Pages**, selecione **Deploy from a branch**, branch `main`, pasta `/ (root)`.
4. O site ficará em `https://<usuario>.github.io/<repositorio>/`.
