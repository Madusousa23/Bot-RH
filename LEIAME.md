# Bot de RH

Site com assistente virtual animada (Sofia) que responde perguntas frequentes de RH.

## Como usar
1. Extraia a pasta e abra `index.html` no navegador (funciona offline, sem instalar nada).
2. Para publicar, envie todos os arquivos para qualquer hospedagem de site estático.

## Como personalizar
- `faq.js`: nome da empresa, nome da assistente, contatos do RH e todas as perguntas/respostas.
  Cada item tem `q` (pergunta do botão), `keywords` (palavras que ativam a resposta) e `a` (resposta).
- `style.css`: cores no topo do arquivo (`:root`).
- `index.html`: o avatar é um SVG; cores de cabelo, pele e roupa podem ser trocadas nos atributos `fill`.

## Observações
- Os textos de exemplo (prazos, benefícios, datas) são genéricos: ajuste para a política da sua empresa.
- A opção "Ativar voz" usa a voz do navegador (melhor no Chrome e Edge).
