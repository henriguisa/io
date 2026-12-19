# henriguisa.github.io

Site do artista Henry Guisa. HTML, CSS e JS puros, sem build.

```
index.html      página única
css/style.css   estilos
js/main.js      parallax do hero, glitch do título, formulário de contato
assets/         imagens (hero.webp, sobre.webp, logo.png, GIFs dos singles)
```

- Formulário: Formspree (`action` no `index.html`), com campo `_gotcha` anti-spam.
- Segurança: Content-Security-Policy por `<meta>` (GitHub Pages não deixa configurar headers). Se adicionar um serviço externo novo (outro embed, analytics), liberar o domínio na CSP.
- Novo single: copiar a seção `#anticorpo`, a letra em `#letra-*` e o GIF em `assets/`.
