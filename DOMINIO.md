# Configurar domínio próprio

O site hoje está em https://wzultrax.github.io/wzultrax/.

## 1. Registrar o domínio

- `natalencantado.com.br` já está registrado por terceiros.
- `natalencantadostore.com.br` apareceu disponível na consulta do Registro.br.
- Registro em https://registro.br (precisa de CPF/CNPJ e pagamento).

## 2. Apontar o DNS (no painel do Registro.br ou Cloudflare)

Para `www.natalencantadostore.com.br`:

- Tipo CNAME · nome `www` · destino `wzultrax.github.io`

Para o domínio raiz (`natalencantadostore.com.br`), use os IPs do GitHub Pages:

```
185.199.108.153
185.199.109.153
185.199.110.153
185.199.111.153
```

## 3. Ativar no GitHub

1. Copie `CNAME.example` para `CNAME` (sem extensão) com o domínio escolhido.
2. Em Settings → Pages → Custom domain, informe o mesmo domínio e salve.
3. Marque **Enforce HTTPS** quando o certificado estiver emitido.

O GitHub emite o certificado SSL automaticamente depois que o DNS apontar para ele.
