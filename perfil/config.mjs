// Tudo que é texto ou cor do perfil fica aqui. Depois de editar: node perfil/build.mjs
export default {
  user: 'AllanMax-dev',
  name: ['ALLAN', 'MAX'],
  headline: 'Engenheiro de Dados Jr na Capgemini, com foco em Databricks',
  location: 'Recife, Brasil',

  // Do mais recente para o mais antigo
  about: [
    ['Engenheiro de Dados Jr na Capgemini', 'desde out/2026'],
    ['foco em Databricks, Delta Lake, Unity Catalog e SQL', 'hoje'],
    ['ClickFênix: ERP multiempresa feito solo, como freelancer', 'projeto'],
    ['estágio em Ciência de Dados no IMIP: SQL, Python e Power BI', 'abr a out/2026'],
    ['residência em ServiceNow, Porto Digital + Capgemini', 'jan a jul/2026'],
    ['init: Análise e Desenvolvimento de Sistemas', 'CESAR School'],
  ],

  // [nome, ícone em icons.json]
  stack: [
    ['Databricks', 'databricks'], ['Delta Lake', 'delta'], ['Python', 'python'], ['PostgreSQL', 'postgresql'],
    ['Power BI', 'powerbi'], ['Azure', 'microsoftazure'], ['AWS', 'amazonwebservices'], ['Lambda', 'awslambda'],
    ['Amazon SQS', 'amazonsqs'], ['Docker', 'docker'], ['Git', 'git'], ['Java', 'openjdk'],
    ['Spring', 'spring'], ['TypeScript', 'typescript'], ['Next.js', 'nextdotjs'], ['Node.js', 'nodedotjs'],
  ],

  // Mesmo critério do README anterior: HTML e CSS fora da conta
  hideLanguages: ['HTML', 'CSS'],

  // O primeiro ocupa a largura toda
  projects: [
    { file: 'clickfenix', title: 'ClickFênix: sistema de gestão', text: ['ERP multiempresa: pedidos pelo celular, logística, financeiro e relatórios.'], tags: ['Django', 'PostgreSQL', 'HTMX', '3.059 testes'] },
    { file: 'databricks', title: 'Databricks Challenge', text: ['Pipeline de dados no Azure Databricks,', 'do dado bruto à tabela pronta para análise.'], tags: ['Databricks', 'Delta Lake', 'SQL'] },
    { file: 'mensageria', title: 'Rota Vital: mensageria', text: ['Fila de guias com a API do Amazon SQS,', 'confirmação após processar e DLQ.'], tags: ['Python', 'boto3', 'SQS', 'Docker'] },
    { file: 'serverless', title: 'Rota Vital: serverless', text: ['Função POST /guias com AWS SAM e Lambda,', 'contrato documentado e testes.'], tags: ['Python', 'AWS SAM', 'Lambda', 'pytest'] },
    { file: 'financeiro', title: 'Controle financeiro', text: ['App full stack com auditoria por pessoa', 'e controle de versão entre dispositivos.'], tags: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma'] },
  ],

  links: [['linkedin', 'LinkedIn'], ['github', 'GitHub'], ['gmail', 'E-mail']],

  // ramp: do quadrado mais fraco ao mais forte
  themes: {
    dark: {
      bg: '#140a0b', border: '#2b1416', empty: '#241113', tile: '#1f1012', text: '#ffffff', muted: '#a98f90', accent: '#f8312f',
      ramp: ['#4a1012', '#6b1416', '#8f191b', '#b51f20', '#dc2827', '#f8443f', '#ff746c', '#ff9f97', '#ffc9c3'],
    },
    light: {
      bg: '#fdf1ea', border: '#efd9cf', empty: '#f1e0d9', tile: '#f6e5de', text: '#1c1011', muted: '#7d6463', accent: '#d9151a',
      ramp: ['#f3c4bb', '#eda59b', '#e6847b', '#de5f58', '#d63a37', '#c51e20', '#a81418', '#860f13', '#600a0e'],
    },
  },
}
