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

  // Paleta inspirada na Capgemini: azul #0070AD, ciano #12ABDB e roxo #2B0A3D
  // ramp: do quadrado mais fraco ao mais forte. langs: posições da ramp usadas nas linguagens
  themes: {
    dark: {
      bg: '#1a0826', border: '#3d1a55', empty: '#2b1140', tile: '#270e39', text: '#ffffff', muted: '#b3a3c4', accent: '#12abdb',
      ramp: ['#0b3f66', '#00588a', '#0070ad', '#0a8ec6', '#12abdb', '#43c1e6', '#78d5ef', '#a8e6f6', '#d6f4fb'],
      langs: [2, 4, 7, 0, 5, 1],
    },
    light: {
      bg: '#f4f9fc', border: '#d0e2ee', empty: '#e0ebf3', tile: '#e8f1f7', text: '#2b0a3d', muted: '#655a73', accent: '#0070ad',
      ramp: ['#b9e3f2', '#8bd2ea', '#4fbfe0', '#12abdb', '#0a8dc4', '#0070ad', '#005a8c', '#4c2468', '#2b0a3d'],
      langs: [5, 3, 8, 1, 7, 0],
    },
  },
}
