# Carta do Pai Natal — app web (PWA estática)

Ao vivo: https://dayinportugal-coder.github.io/carta-pai-natal/ (GitHub Pages).

- Sem build e sem servidor: HTML/CSS/JS + fontes OFL (Cinzel, EB Garamond, Cormorant Garamond, Great Vibes, Caveat) alojadas no site; fundos dos PDFs do pack.
- Funções: carta (3 estilos, pré-visualização ao vivo em canvas), Certificado da Lista dos Bem-Comportados (selo dourado), lista de desejos, recado/história para ler (com leitura em voz alta se o browser suportar), contagem decrescente, neve desligável, PT/EN, link para a família com envelope animado (dados só no #), guardar PNG, guardar PDF A4 (retrato/paisagem), partilhar imagem, imprimir, offline (sw.js), autosave local.
- Caminhos relativos: funciona em subpastas (GitHub Pages) e dentro da app Android (WebViewAssetLoader).
- App Android: usa a ponte AndroidBridge (guardar ficheiros, partilhar, imprimir) com alternativa web no browser.
- Contacto: Pedro Carvalho · Day in Portugal · dayinportugal@gmail.com
