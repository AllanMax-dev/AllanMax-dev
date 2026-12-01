<p align="center">
  <img src="assets/hero.png" width="100%" alt="ClickFênix: painel financeiro no computador e portal do representante no celular">
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white" alt="Python">
  <img src="https://img.shields.io/badge/Django%205.2-092E20?style=for-the-badge&logo=django&logoColor=white" alt="Django 5.2">
  <img src="https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white" alt="PostgreSQL">
  <img src="https://img.shields.io/badge/HTMX-3366CC?style=for-the-badge&logo=htmx&logoColor=white" alt="HTMX">
  <img src="https://img.shields.io/badge/pytest-0A9EDC?style=for-the-badge&logo=pytest&logoColor=white" alt="pytest">
  <img src="https://img.shields.io/badge/GitHub%20Actions-2088FF?style=for-the-badge&logo=githubactions&logoColor=white" alt="GitHub Actions">
</p>

**ClickFênix** é um sistema de gestão que desenvolvi sozinho, como freelancer, para um grupo de empresas do setor de materiais de construção. Ele substitui um ERP de mercado no ciclo do pedido: o representante vende pelo celular, a pré-venda confirma, a logística programa e entrega, e o financeiro recebe e paga.

> O código-fonte é privado por contrato com o cliente. Este repositório mostra o projeto. Todas as telas usam **dados fictícios**.

## 📈 Em números

| 🐍 Código | 🧪 Testes | 🗄️ Banco | 📐 Decisões |
| :---: | :---: | :---: | :---: |
| **28 mil** linhas de Python | **3.059** testes automáticos | **65** migrations | **44** decisões técnicas registradas |

## 🖥️ Telas do escritório

<table>
  <tr>
    <td><img src="telas/painel.png" alt="Painel inicial com resumo financeiro e fluxo de caixa"><br><b>Painel inicial</b>: resumo do dia e fluxo de caixa de 6 meses</td>
    <td><img src="telas/pedidos.png" alt="Lista de pedidos com filtros e ações em lote"><br><b>Pedidos</b>: filtros, ordenação e ações em lote</td>
  </tr>
  <tr>
    <td><img src="telas/pedido-detalhe.png" alt="Detalhe do pedido com itens, pré-venda e entrega"><br><b>Detalhe do pedido</b>: itens, margem, pré-venda e entrega</td>
    <td><img src="telas/logistica.png" alt="Quadro da logística com cargas programadas e em rota"><br><b>Logística</b>: cargas por situação, do programar à entrega</td>
  </tr>
  <tr>
    <td><img src="telas/contas-a-receber.png" alt="Contas a receber com baixa e estorno"><br><b>Contas a receber</b>: títulos, baixas e comprovantes</td>
    <td><img src="telas/dre.png" alt="DRE mês a mês por competência"><br><b>DRE</b>: resultado mês a mês por competência</td>
  </tr>
  <tr>
    <td><img src="telas/analise-de-vendas.png" alt="Análise de vendas por representante"><br><b>Análise de vendas</b>: rentabilidade e pontualidade, com Excel</td>
    <td><img src="telas/curva-abc.png" alt="Curva ABC de produtos"><br><b>Curva ABC</b>: produtos por faturamento e margem</td>
  </tr>
</table>

## 📱 Portal do representante (celular)

<p align="center">
  <img src="telas/celular-meus-pedidos.png" width="23%" alt="Meus pedidos no celular">
  <img src="telas/celular-novo-pedido.png" width="23%" alt="Novo pedido no celular">
  <img src="telas/celular-carteira.png" width="23%" alt="Carteira de clientes no celular">
  <img src="telas/celular-comissao.png" width="23%" alt="Comissão do mês no celular">
</p>

## 🧩 O que o sistema faz

- 🛒 **Pedidos**: portal do representante no celular e pedido interno, com trava de preço mínimo, limite de crédito e bloqueio por título atrasado
- 📞 **Pré-venda**: fila de confirmação por telefone, com tentativas registradas
- 🚚 **Logística**: programação de cargas, saída, entrega parcial ou total com foto do vale, reprogramação e cancelamento
- 💰 **Financeiro**: contas a receber e a pagar, baixas, estornos, compras, despesas recorrentes e devoluções
- 📊 **Relatórios**: DRE, comissão, curva ABC, comprados x vendidos e análise de vendas (tela, CSV e Excel)
- 🔁 **Migração**: importação do ERP antigo a partir das planilhas de relatórios, com conferência antes de gravar

## 🛠️ Destaques técnicos

- **Multiempresa no servidor**: cada consulta é filtrada pela empresa ativa, e um teste de varredura falha se algum código acessar dados sem esse filtro
- **Auditoria que não se apaga**: registro de quem fez o quê, com valor anterior e novo, protegido por trigger no PostgreSQL
- **Dinheiro sem erro de arredondamento**: `Decimal` em tudo, parcelas em centavos e operações em `transaction.atomic()` com `select_for_update()` numa ordem única de travas, para evitar deadlock
- **Segurança**: verificação em duas etapas (TOTP) com códigos de recuperação, bloqueio de login por conta e IP, permissões em três camadas (empresa, ação e carteira do representante) e anexos só por link temporário
- **Interface leve**: templates Django com HTMX, sem framework de frontend; os gráficos são SVG gerados no servidor
- **Especificação ligada a testes**: cada critério de aceite tem um teste marcado, e a funcionalidade só é dada como pronta quando a auditoria da especificação passa
- **CI**: lint e formatação com `ruff`, a suíte com `pytest` e checagem de dependências vulneráveis com `pip-audit` a cada envio

## 👤 Autor

**Allan Max**, Engenheiro de Dados Jr na Capgemini e estudante de ADS na CESAR School.

<a href="https://www.linkedin.com/in/allan-max-jrl/"><img src="https://img.shields.io/badge/LinkedIn-allan--max--jrl-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn"></a>
<a href="https://github.com/AllanMax-dev"><img src="https://img.shields.io/badge/GitHub-AllanMax--dev-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub"></a>
