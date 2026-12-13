// ===== CONFIGURAÇÃO — edite aqui =====
const CONFIG = {
  empresa: "Sua Empresa",
  nomeBot: "Sofia",
  emailRH: "rh@suaempresa.com.br",
  telefoneRH: "(11) 0000-0000",
  saudacao: "Olá! Eu sou a Sofia, assistente virtual do RH. Escolha uma pergunta abaixo ou digite sua dúvida."
};

// ===== PERGUNTAS E RESPOSTAS =====
// q: pergunta exibida | keywords: palavras que ativam a resposta | a: resposta
// Os textos abaixo são exemplos: ajuste conforme a política da sua empresa.
const FAQ = [
  { q: "Como solicitar férias?",
    keywords: ["ferias", "tirar ferias", "solicitar ferias", "descanso"],
    a: "Para solicitar férias, acesse o portal do colaborador, vá em “Férias” e escolha o período. Seu gestor aprova e o RH confirma. Peça com pelo menos 30 dias de antecedência." },
  { q: "Quando sai o holerite?",
    keywords: ["holerite", "contracheque", "recibo de pagamento", "demonstrativo"],
    a: "O holerite fica disponível no portal do colaborador até o 5º dia útil de cada mês, na aba “Meus pagamentos”." },
  { q: "Qual a data do pagamento?",
    keywords: ["pagamento", "salario", "dia de pagar", "quando pagam", "data do pagamento"],
    a: "O salário é pago até o 5º dia útil do mês seguinte ao trabalhado. O adiantamento, quando aplicável, é pago no dia 20." },
  { q: "Como funciona o plano de saúde?",
    keywords: ["plano de saude", "convenio", "medico", "dependente", "plano medico", "odontologico"],
    a: "O plano de saúde é oferecido após o período de experiência. Dependentes podem ser incluídos mediante documentação. Fale com o RH para ver as condições e a rede credenciada." },
  { q: "Como entregar um atestado médico?",
    keywords: ["atestado", "falta medica", "doente", "consulta", "afastamento"],
    a: "Envie a foto do atestado para o seu gestor e para o RH em até 48 horas. O original deve ser entregue ao retornar ao trabalho." },
  { q: "Como funciona o banco de horas?",
    keywords: ["banco de horas", "hora extra", "horas extras", "compensacao", "compensar"],
    a: "As horas extras são registradas no banco de horas e podem ser compensadas em folgas, combinadas com o gestor. Consulte seu saldo no sistema de ponto." },
  { q: "Quais benefícios eu tenho?",
    keywords: ["beneficios", "vale refeicao", "vale alimentacao", "vale transporte", "vr", "va", "vt", "gympass"],
    a: "Os benefícios incluem vale-refeição/alimentação, vale-transporte, plano de saúde e outros conforme o cargo. Veja a lista completa no portal, na aba “Benefícios”." },
  { q: "Posso trabalhar em home office?",
    keywords: ["home office", "remoto", "trabalho remoto", "trabalhar de casa", "hibrido"],
    a: "A política de trabalho remoto depende da área e do cargo. Converse com seu gestor; o RH formaliza o acordo quando aprovado." },
  { q: "Como funciona o 13º salário?",
    keywords: ["13", "decimo terceiro", "13 salario", "decimo"],
    a: "O 13º é pago em duas parcelas: a primeira até 30 de novembro e a segunda até 20 de dezembro." },
  { q: "Quais documentos preciso para a admissão?",
    keywords: ["admissao", "documentos", "contratacao", "novo colaborador", "comecar", "entrar na empresa"],
    a: "Para a admissão, leve RG, CPF, CTPS (ou número do PIS), comprovante de residência, título de eleitor, certidão de nascimento/casamento, foto 3x4 e dados bancários." },
  { q: "Como funciona a licença maternidade/paternidade?",
    keywords: ["licenca", "maternidade", "paternidade", "gravida", "bebe", "filho"],
    a: "A licença-maternidade é de 120 dias (180 se a empresa aderir ao Empresa Cidadã) e a paternidade é de 5 dias, podendo chegar a 20. Avise o RH assim que possível e envie a documentação." },
  { q: "Como falar com o RH?",
    keywords: ["contato", "falar com rh", "telefone", "email", "e-mail", "atendimento", "humano", "ajuda"],
    a: "Você pode falar com o RH por e-mail em " + CONFIG.emailRH + " ou pelo telefone " + CONFIG.telefoneRH + ", em dias úteis, das 9h às 18h." }
];
