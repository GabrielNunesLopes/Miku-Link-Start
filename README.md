# Miku Maphia + LINK START! Fan Wiki

Este repositório tem dois sites:

| Endereço | Pasta | O que é |
|---|---|---|
| `.../Miku-Link-Start/` | raiz (`index.html`, `estilo.css`, `img/`) | Site da guilda **Miku Maphia** |
| `.../Miku-Link-Start/wiki/` | `wiki/` | Wiki do jogo LINK START! |

Site estático, sem build: é só HTML, CSS e imagens.

## Branches

- **`main`**: o que está no ar hoje (só a wiki).
- **`guilda`**: o site novo, com a guilda na raiz e a wiki em `/wiki`. **Trabalhem aqui.**

Quando o site da guilda estiver pronto, o dono do repositório troca o GitHub Pages para publicar a branch `guilda` (ou junta `guilda` na `main`).

## Como mexer no site da guilda

1. Clonar e entrar na branch:
   ```
   git clone https://github.com/GabrielNunesLopes/Miku-Link-Start.git
   cd Miku-Link-Start
   git switch guilda
   ```
2. Editar `index.html` e `estilo.css` na raiz. Imagens novas vão em `img/` (na raiz).
3. Ver no navegador: abrir um servidor na pasta e acessar `http://localhost:8000/`:
   ```
   npx serve -l 8000 .
   ```
   (ou `python -m http.server 8000`)
4. Enviar:
   ```
   git add -A
   git commit -m "o que mudou"
   git push origin guilda
   ```

Antes de começar a mexer, rode `git pull` para pegar o que o outro já enviou.

## Regras

- **Não mexam na pasta `wiki/`** a não ser para mudar a wiki. O site da guilda é só o que está fora dela.
- Links para a wiki usam o caminho relativo `wiki/` (ex.: `<a href="wiki/">`). Não usem `/wiki/` com barra no começo, porque no GitHub Pages o site fica dentro de `/Miku-Link-Start/`.
- Nada de senha, token ou chave no repositório: ele é público.
- `vercel.json` (na raiz) tem os cabeçalhos de segurança, caso o site vá para a Vercel um dia.

## Créditos da wiki

Criada por **glzyzy** ([Discord](https://discord.gg/WX8FktBaAZ)). Fontes: prints do jogo, a [LinkStart Wiki no Fandom](https://linkstart.fandom.com/wiki/LinkStart_Wiki) (imagens CC BY-SA) e o [Trello fan-made](https://trello.com/b/RXPuVmHp/link-start-fan-made). Sem ligação com os criadores do jogo ou com o Roblox.
