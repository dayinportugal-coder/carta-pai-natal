# Carta do Pai Natal — app web (PWA estática)
Ao vivo: https://carta-pai-natal.netlify.app (Netlify "carta-pai-natal", id c2ac79aa-df60-499d-80da-10c645eb3ae0, equipa dayinportugal).
- Sem build e sem servidor: HTML/CSS/JS + fontes OFL (Cinzel, EB Garamond, Cormorant Garamond, Great Vibes, Caveat) alojadas no site; fundos dos PDFs do pack.
- Funções: carta (3 estilos, pré-visualização ao vivo em canvas), Certificado da Lista dos Bem-Comportados (selo dourado), lista de desejos, recado/história para ler (com leitura em voz alta se o browser suportar), contagem decrescente, neve desligável, PT/EN, link para a família com envelope animado (dados só no #), guardar PNG, imprimir/PDF A4 (retrato/paisagem), offline (sw.js), autosave local.
- Testes: `python3 ../app-web-tests/e2e.py URL` e `python3 ../app-web-tests/print_test.py URL` (Chrome do sistema).
- Publicar: pedir ao conector Netlify (deploy-site) o comando `npx @netlify/mcp ... --site-id c2ac79aa-...` e corrê-lo nesta pasta (a CLI netlify local não tem acesso a esta conta).
