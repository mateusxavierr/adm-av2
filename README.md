# ADM · AV2

Site de revisão da AV2 de Administração de Empresas (CESAR School 2026.2, prof. Edinaldo Barros).
Cinco temas, um por questão da prova: Liderança, Comunicação, Organização, Processos e Plataformas.

No ar: https://mateusxavierr.github.io/adm-av2/

## O que tem

- **Início:** quanto do conteúdo você já cobriu e quanto falta pra prova.
- **Temas:** cada tema tem quatro abas.
  - Conteúdo: os tópicos da apostila em sanfona, com checkbox de "estudei" e um quadro "Não confunda".
  - Cartões: baralho de pergunta e resposta. Toque vira; "Sabia" tira da fila, "Não sabia" manda pro fim. Setas do teclado também funcionam.
  - Objetivas: casos curtos com 4 alternativas de tamanho parecido, embaralhadas a cada pessoa. A explicação aparece depois de responder.
  - Dissertativas: as questões da prova treino e outras novas, no mesmo molde. A ajuda abre em degraus: dica, depois o que o corretor cobra (checklist pra marcar), depois a resposta modelo, que só libera depois de 30 palavras escritas.
- **Simulado:** uma dissertativa por tema, com relógio. Ao entregar, você marca o checklist de cada questão e sai uma nota estimada de 0 a 10.
- **Exportar:** gera um texto com suas respostas e os critérios pra colar numa IA e pedir correção. Também baixa e restaura um backup do progresso.

Tudo o que você responde fica salvo só no navegador (localStorage, chave `adm-av2`).

## Como rodar local

Site estático, sem build:

```bash
python3 -m http.server 8971
```

Depois abra http://localhost:8971.

## Como editar o conteúdo

Cada tema é um arquivo em `js/temas/` que adiciona um objeto em `window.TEMAS`:
`topicos`, `confunda`, `cartoes` (`f` frente, `v` verso), `objetivas` (`q`, `o` com 4 opções, `c` índice da certa, `e` explicação) e `dissertativas` (`q`, `dica`, `pontos`, `modelo`).
Depois de mudar CSS ou JS, suba o `?v=` no `index.html` pra furar o cache.

## Visual

Design system do site da MXC Digital: fundo deep → bg → surface, azul #2F67FC só em ação, Plus Jakarta Sans + Epilogue, cartão com degradê e fio de luz, menu-pílula com indicador que desliza.
