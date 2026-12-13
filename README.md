# Bot de RH com avatar animado

Site de perguntas e respostas para o RH de uma empresa, com uma assistente virtual (Sofia) que pisca, balança a cabeça, acena e mexe a boca enquanto responde. Pode falar em voz feminina usando a voz do próprio navegador.

Feito só com HTML, CSS e JavaScript puro: não precisa de servidor, banco de dados nem instalação de pacotes.

## Funcionalidades

- Chat com respostas para perguntas frequentes de RH (férias, holerite, benefícios, atestado, banco de horas, 13º, admissão, licenças e contato).
- Botões de perguntas rápidas e campo para digitar a dúvida.
- Reconhecimento por palavras-chave, sem diferenciar maiúsculas, minúsculas e acentos.
- Avatar em SVG animado: piscar, respiração, movimento de cabeça, boca que abre e fecha ao falar e aceno de boas-vindas.
- Opção "Ativar voz" que lê as respostas em português do Brasil, preferindo uma voz feminina.
- Layout responsivo (computador e celular) e respeito à preferência de movimento reduzido do sistema.

## Estrutura do projeto

```
bot-rh/
├── index.html   # estrutura da página e o avatar (SVG)
├── style.css    # cores, layout e animações
├── faq.js       # configurações da empresa e todas as perguntas/respostas
├── app.js       # lógica do chat, animação da boca e voz
└── README.md
```

## Como executar

Opção 1 (mais simples): extraia a pasta e dê dois cliques em `index.html`.

Opção 2 (servidor local), dentro da pasta do projeto:

```bash
python -m http.server 8000
```

Depois abra `http://localhost:8000` no navegador. No Linux e no Mac pode ser necessário usar `python3`.

## Como personalizar

### Dados da empresa e do bot

No início do `faq.js`:

```js
const CONFIG = {
  empresa: "Sua Empresa",
  nomeBot: "Sofia",
  emailRH: "rh@suaempresa.com.br",
  telefoneRH: "(11) 0000-0000",
  saudacao: "Olá! Eu sou a Sofia, assistente virtual do RH. ..."
};
```

### Perguntas e respostas

Cada item da lista `FAQ` no `faq.js` tem três campos:

```js
{
  q: "Como solicitar férias?",                       // texto do botão de pergunta
  keywords: ["ferias", "solicitar ferias"],          // palavras que ativam a resposta
  a: "Acesse o portal do colaborador, vá em..."      // resposta exibida
}
```

- Escreva as `keywords` em minúsculas e sem acento. Frases com mais palavras pesam mais na escolha da resposta.
- Os 6 primeiros itens da lista viram botões de pergunta rápida. Para mudar isso, edite `FAQ.slice(0, 6)` no `app.js`.
- Os textos de exemplo (prazos, datas, benefícios) são genéricos. Ajuste para a política real da empresa antes de publicar.

### Visual

- **Cores da interface:** variáveis no topo do `style.css` (`:root`).
- **Avatar:** é um SVG dentro do `index.html`. Cabelo, pele, roupa e acessórios podem ser trocados nos gradientes do bloco `<defs>` e nos atributos `fill`.

## Voz

A voz usa a Web Speech API do navegador. O código procura uma voz em português do Brasil e prefere nomes femininos (por exemplo Google português do Brasil, Maria, Francisca, Luciana). Se não encontrar, usa outra voz em português e aumenta o tom.

As vozes disponíveis dependem do navegador e do sistema operacional, então o resultado pode variar. Em geral funciona melhor no Chrome e no Edge. A voz começa desligada: o usuário precisa marcar "Ativar voz".

## Publicação

Por ser um site estático, basta enviar todos os arquivos para qualquer hospedagem estática (GitHub Pages, Netlify, Vercel ou o servidor da própria empresa).

## Limitações

- As respostas são fixas e vêm só do `faq.js`; o bot não usa inteligência artificial nem consulta sistemas internos.
- O reconhecimento é por palavras-chave. Se a pergunta não tiver nenhuma delas, o bot indica o contato do RH.
- Não há registro de conversas: nada é salvo nem enviado para fora do navegador.

## Ideias de evolução

- Integrar com o sistema de RH da empresa para consultar saldo de férias e banco de horas.
- Conectar a um modelo de linguagem para entender perguntas mais livres.
- Adicionar mais idiomas e um botão para encaminhar a dúvida direto ao RH.
