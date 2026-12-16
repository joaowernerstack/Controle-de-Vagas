# Guia técnico

Este documento descreve a implementação atual do Controle de Vagas para quem precisa executar, manter ou estender o projeto.

> **Versão do produto:** 2.0 · **Público:** desenvolvimento e manutenção · **Revisado em:** 13/12/2026

## Sumário

1. [Visão geral e arquitetura](#1-visão-geral)
2. [Arquivos e responsabilidades](#2-arquivos-e-responsabilidades)
3. [Modelo de dados](#3-modelo-de-dados)
4. [Persistência, origem e migração](#4-persistência-origem-e-migração)
5. [Importação e exportação](#5-importação-e-exportação)
6. [Execução e publicação](#6-executar-localmente)
7. [Manutenção e convenções](#7-manutenção-e-convenções)
8. [Testes e checklist manual](#8-testes-e-checklist-manual)
9. [Privacidade e segurança](#9-privacidade-e-segurança)
10. [Escopo e versão](#10-escopo-e-versão)

## 1. Visão geral

Aplicação estática feita com HTML, CSS e JavaScript nativo. Não há servidor de aplicação, API, framework, banco de dados, processo de build ou dependências npm. A interface e a lógica executam no navegador; os registros são persistidos no `localStorage`.

### Arquitetura

```mermaid
flowchart LR
    pessoa[Pessoa usuária] --> navegador[Navegador]
    navegador --> html[index.html]
    html --> css[style.css]
    html --> js[script.js]
    js <--> dados[(localStorage)]
    html -. recursos visuais .-> cdn[Google Fonts e Font Awesome]
    dados -. evento storage .-> outraAba[Outra aba da mesma origem]
```

O navegador executa a interface e a lógica. Os dados das vagas não passam por servidor ou pelos CDNs; apenas as fontes e os ícones dependem de solicitações externas. A sincronização de abas usa o evento nativo `storage`.

### Fluxo de inicialização

1. `index.html` monta a página e carrega `css/style.css` e `js/script.js`.
2. O script lê a chave `controleVagasEmprego_v1`.
3. Se a chave não existir (`null`), mostra os quatro registros de demonstração em memória.
4. Se a chave existir, valida e normaliza a lista JSON. Uma lista vazia (`[]`) permanece vazia.
5. Os cartões e indicadores são renderizados a partir do estado atual.
6. Cadastro, edição, mudança de situação, exclusão e importação atualizam o estado e tentam gravá-lo no `localStorage`.
7. A preferência de tema é lida e salva separadamente na chave `controleVagasTema`; sem preferência gravada, usa o tema do sistema.

As vagas de demonstração não são gravadas automaticamente. A primeira alteração salva a lista completa, incluindo os exemplos que ainda não tiverem sido editados ou removidos.

### Fluxo de gravação

```mermaid
sequenceDiagram
    actor Pessoa
    participant Formulario
    participant Script
    participant Armazenamento as localStorage
    Pessoa->>Formulario: Preenche e envia
    Formulario->>Script: Evento submit
    Script->>Script: Lê, remove espaços externos e monta o registro
    Script->>Armazenamento: Grava a lista JSON
    Script->>Formulario: Atualiza cartões e indicadores
```

O formulário usa validação nativa do navegador para os campos obrigatórios e seus limites de caracteres. A função de armazenamento captura falhas de `localStorage`, apresenta uma mensagem e um alerta, mas mantém a alteração apenas em memória; recarregar a página após essa falha pode perder a alteração não persistida.

## 2. Arquivos e responsabilidades

| Arquivo | Responsabilidade |
|---|---|
| `index.html` | Estrutura da página, navegação, indicadores, filtros, modal e campos do formulário. |
| `css/style.css` | Identidade visual, cartões, formulário, estados e regras responsivas. |
| `js/script.js` | Modelo em memória, validação, renderização, CRUD, filtros, armazenamento e backups. |
| `README.md` | Visão geral e início rápido do projeto. |
| `docs/Central de documentação.MD` | Índice da documentação e orientação de leitura. |
| `docs/GUIA_DO_USUARIO.md` | Procedimentos e orientação para usuários. |
| `docs/REGRAS_DE_NEGOCIO.md` | Regras vigentes identificadas e comportamento observável. |
| `docs/HISTORIAS_DE_USUARIO.md` | Histórias, critérios de aceite e rastreabilidade. |
| `docs/GUIA_TECNICO.md` | Arquitetura, dados, execução, manutenção e validação. |
| `docs/HISTORICO_E_DECISOES.md` | Evolução do produto e decisões registradas. |

## 3. Modelo de dados

O armazenamento e o backup são uma lista JSON de objetos com este formato:

```json
[
  {
    "id": "identificador-unico",
    "titulo": "Analista de Marketing Pleno",
    "empresa": "Empresa Exemplo",
    "area": "Marketing",
    "local": "São Paulo, SP",
    "contrato": "clt",
    "modalidade": "hibrido",
    "salario": "R$ 4.000 a R$ 5.500",
    "prazo": "2026-12-31",
    "dataRetorno": "2026-12-30",
    "status": "aberta",
    "descricao": "Resumo e objetivo da oportunidade.",
    "responsabilidades": "Atividades esperadas no cargo.",
    "requisitos": "Experiência e qualificações desejadas.",
    "beneficios": "Benefícios oferecidos.",
    "observacoes": "Anotações internas da equipe."
  }
]
```

### Campos e valores

| Propriedade | Tipo | Obrigatória no formulário | Valores/regras |
|---|---|---:|---|
| `id` | string ou number | Gerada pela aplicação | Deve ser única na lista. O formulário gera UUID quando disponível e usa um identificador alternativo quando não. |
| `titulo` | string | Sim | Não pode ser vazia. Limite de 120 caracteres no formulário. |
| `empresa` | string | Sim | Não pode ser vazia. Limite de 120 caracteres no formulário. |
| `area` | string | Não | Limite de 80 caracteres no formulário. |
| `local` | string | Não | Limite de 120 caracteres no formulário. |
| `contrato` | string | Não | `clt`, `pj`, `estagio`, `aprendiz`, `temporario`, `freelancer` ou `outro`. |
| `modalidade` | string | Não | `presencial`, `hibrido` ou `remoto`. |
| `salario` | string | Não | Texto livre, limite de 100 caracteres no formulário. |
| `prazo` | string | Não | O formulário grava a data como produzida pelo input HTML `date` (`AAAA-MM-DD`) ou string vazia. |
| `dataRetorno` | string | Não | Data prevista para receber retorno, no formato `AAAA-MM-DD` ou string vazia. |
| `status` | string | Sim | `aberta`, `pausada` ou `encerrada`. |
| `descricao` | string | Sim | Limite de 3.000 caracteres no formulário. |
| `responsabilidades` | string | Não | Limite de 2.000 caracteres no formulário. |
| `requisitos` | string | Não | Limite de 2.000 caracteres no formulário. |
| `beneficios` | string | Não | Limite de 1.000 caracteres no formulário. |
| `observacoes` | string | Não | Limite de 2.000 caracteres no formulário. |

Os limites são atributos dos campos do formulário; a normalização de backup verifica tipos, campos principais, enums e IDs, mas não reaplica os limites de comprimento nem valida semanticamente o formato das datas. Assim, backups gerados pela aplicação usam `AAAA-MM-DD`, mas a importação atualmente aceita qualquer string em `prazo` e `dataRetorno`. Campos de texto opcionais ausentes em um backup são normalizados para string vazia. Se `contrato` ou `modalidade` estiverem ausentes, são usados `outro` e `presencial`, respectivamente.

IDs são comparados como texto durante a validação: `1` e `"1"` são considerados o mesmo ID. Títulos iguais são permitidos.

### Regras da interface

- O formulário exige título, empresa e descrição; os outros campos podem permanecer vazios.
- A situação pode ser alterada livremente entre `aberta`, `pausada` e `encerrada`. Não há fluxo obrigatório de transição.
- A pesquisa considera título, empresa, área, localização, salário, descrição, responsabilidades, requisitos, benefícios e observações. Ela ignora maiúsculas/minúsculas, mas não remove acentos.
- Os filtros de situação e modalidade são combinados com a pesquisa: todos os critérios selecionados precisam corresponder.
- Os indicadores contam a lista completa, independentemente dos filtros ativos. O percentual central é `quantidade aberta / quantidade total`, arredondado para o inteiro mais próximo; com lista vazia, é `0%`.
- A descrição no cartão é um resumo visual; os detalhes completos ficam em um elemento expansível.
- O conteúdo digitado é renderizado como texto, não como HTML.

## 4. Persistência, origem e migração

- Chave atual: `controleVagasEmprego_v1`.
- Chave antiga do protótipo de estacionamento: `controleVagas`.
- A chave antiga não é sobrescrita nem convertida automaticamente.
- `localStorage` pertence à origem e ao perfil do navegador. Abrir via `file://`, servidor local e domínio hospedado pode levar a áreas de armazenamento diferentes, conforme o navegador.
- A aplicação ou outro script na mesma origem pode ler os registros. `localStorage` não é criptografado nem protegido por login.
- O evento `storage` sincroniza alterações feitas em outra aba que compartilhe a mesma origem.

Ao alterar o modelo de dados, mantenha leitura tolerante de campos opcionais ou introduza uma nova versão de chave e documente como os dados anteriores serão preservados ou migrados. Não reaproveite a chave de estacionamento para registros de emprego.

## 5. Importação e exportação

### Exportação

O botão exporta o estado atual como JSON usando `Blob`, `URL.createObjectURL` e um link de download. O nome inclui a data UTC no formato `controle-de-vagas-AAAA-MM-DD.json`.

### Importação

O arquivo deve ser um array JSON. Cada item precisa ter um ID string/number, título e empresa não vazios e situação válida. IDs duplicados, enums desconhecidos, campos opcionais com tipo diferente de string ou JSON inválido são rejeitados. Campos de texto opcionais ausentes recebem `""`.

A lista normalizada substitui o estado inteiro após confirmação do usuário. `[]` é válido e remove todos os registros. O backup exportado é o mecanismo disponível para recuperação; não há histórico ou função de desfazer.

## 6. Executar localmente

### Abrir diretamente

Abra `index.html`, na raiz do repositório, em um navegador moderno. Isso é suficiente para experimentar a interface.

### Usar um servidor estático local (opcional)

No PowerShell, na raiz do repositório, se Python estiver instalado:

```powershell
python -m http.server 8000
```

Depois abra `http://localhost:8000`. O servidor só entrega arquivos estáticos; não implementa API nem armazena dados. Um servidor estático equivalente ou a extensão Live Server do VS Code também pode ser usado.

Não há comandos `npm install`, `npm run build` ou compilação configurados.

### Hospedagem estática

A aplicação pode ser hospedada como arquivos estáticos, sem backend. Os registros continuam locais ao navegador do visitante. Uma mudança entre `file://`, `localhost` e um domínio publicado geralmente muda a origem e, portanto, a área de `localStorage`; use exportação/importação JSON para transportar registros entre origens.

## 7. Manutenção e convenções

- Mantenha nomes de IDs HTML sincronizados com os seletores usados em `script.js`.
- Ao adicionar uma propriedade, atualize conjuntamente: formulário, leitura/escrita, preenchimento do modal de edição, normalização de importação, cartão/detalhes, busca, exemplos e documentação.
- Use `textContent`/nós de texto para conteúdo fornecido pelo usuário. Não interpolar dados de vagas em `innerHTML`.
- Atualize os indicadores e a documentação quando alterar situações ou critérios de contagem.
- Quando mudar `chaveArmazenamento`, preserve os dados antigos e explique a migração no README e neste guia.
- Mantenha limites de campos compatíveis entre o formulário e a tabela de dados deste documento.
- Ícones e fonte vêm de Font Awesome e Google Fonts via CDN. Não são necessários para a lógica funcionar.

## 8. Testes e checklist manual

O repositório não contém runner de testes automatizados nem etapa de build. Para validar mudanças funcionais no navegador:

1. Abra a aplicação e confirme que os exemplos e indicadores aparecem.
2. Abra **Nova vaga** e tente salvar sem cargo, empresa ou descrição; a validação do navegador deve impedir o envio.
3. Cadastre uma oportunidade preenchendo todos os campos, inclusive texto com acentos e múltiplas linhas.
4. Confirme que salário, modalidade, situação e descrição são exibidos no cartão e que os detalhes expandem.
5. Edite a vaga, salve e recarregue a página; as alterações devem persistir.
6. Mude a situação pelo cartão e confirme a atualização dos indicadores.
7. Pesquise por empresa, requisito ou observação e combine os filtros de situação/modalidade.
8. Exporte um backup, importe-o e confirme que os campos são preservados.
9. Teste um JSON inválido e um JSON com IDs duplicados; ambos devem ser rejeitados sem substituir os registros atuais.
10. Teste exclusão e cancelamento da confirmação.
11. Verifique o layout em larguras de 320 px, 375 px, 768 px e desktop, sem rolagem horizontal.
12. Confirme que a chave `controleVagas` antiga não foi alterada.

## 9. Privacidade e segurança

Todos os registros ficam no navegador local e não são enviados pela aplicação. Isso não equivale a criptografia ou controle de acesso: quem usa o mesmo perfil do navegador pode acessar os registros, inclusive observações internas. Evite armazenar senhas, dados pessoais sensíveis ou conteúdo que exija controles de acesso.

Ao hospedar a aplicação em um site estático, os dados ainda ficam no navegador do visitante, mas a hospedagem e os CDNs de fonte/ícones envolvem solicitações de rede. Não existe autenticação, autorização, API ou envio dos registros para esses serviços externos.

## 10. Escopo e versão

### Recursos fora do escopo atual

O sistema organiza vagas e seus detalhes. Não administra pessoas candidatas, currículos, etapas individuais de entrevista, aprovação, contratação, publicação em portais ou histórico de alterações. Esses recursos exigiriam um modelo de dados e uma solução de armazenamento além do escopo atual.

### Versão 2.0

A versão 2.0 direciona o produto para oportunidades de emprego. Ela grava em `controleVagasEmprego_v1`, sem sobrescrever automaticamente os dados da chave `controleVagas` da antiga versão de estacionamento.
