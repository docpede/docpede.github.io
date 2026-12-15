# Página para secretárias

`docpede.com.br/secretarias/`: página para a secretária conhecer o Docpede e apresentar ao médico. Mesmo visual da página inicial (cores, botões, topo, rodapé e perguntas copiados de lá).

- **Telas:** fotos reais do sistema com pacientes inventados, em `img/secretarias/` (médica de exemplo "Dra. Ana Souza", secretária "Carla Mendes"). Nunca usar tela de consultório real.
- **3D:** o mesmo módulo e os mesmos modelos da página inicial (`/3d/`). Um aparelho com várias telas é um `<div data-aparelho="mac|fone" data-tela="0">` com uma `<img>` por tela; a página troca `data-tela` e a tela esmaece. O 3D só começa depois do primeiro gesto da pessoa; antes, aparece a moldura com a mesma tela.
- **Calculadora e mensagem ao médico:** vêm de `/componentes/` (ver o README de lá).
- **O que a secretária faz e o que é do médico:** ela organiza, pede ao paciente o que falta, anexa e deixa nota interna. Prescrever, concluir como emitido e chamar para consulta são do médico. Texto novo aqui precisa respeitar isso.
- **SEO:** um só `<h1>`, perguntas também no JSON-LD (`FAQPage`), está no `sitemap.xml` e no `llms.txt` (gerados por `blog-src/build.mjs`).
