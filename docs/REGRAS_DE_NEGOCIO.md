markdown

# Regras de Negócio

Este documento estabelece as regras de negócio vigentes do **Controle de Vagas — versão 2.0**, descrevendo os comportamentos funcionais, as validações e as restrições aplicáveis à operação do sistema.

As regras documentadas correspondem às funcionalidades implementadas e constituem referência para análise de requisitos, desenvolvimento, testes e manutenção.

> **Versão:** 2.0  
> **Classificação:** Especificação de regras de negócio  
> **Público-alvo:** Produto, recrutamento, qualidade e desenvolvimento  
> **Status:** Vigente

## Sumário

- [1. Escopo do sistema](#1-escopo-do-sistema)
- [2. Cadastro e gerenciamento de informações](#2-cadastro-e-gerenciamento-de-informações)
- [3. Situação e acompanhamento](#3-situação-e-acompanhamento)
- [4. Pesquisa e indicadores](#4-pesquisa-e-indicadores)
- [5. Persistência e gerenciamento de dados](#5-persistência-e-gerenciamento-de-dados)
- [6. Privacidade e restrições funcionais](#6-privacidade-e-restrições-funcionais)
- [7. Rastreabilidade técnica](#7-rastreabilidade-técnica)

---

## 1. Escopo do sistema

O Controle de Vagas é uma aplicação estática destinada ao cadastro, à organização e ao acompanhamento local de oportunidades de emprego.

Cada registro representa uma oportunidade de trabalho e contém informações relacionadas à vaga, à empresa contratante, às condições oferecidas e à situação atual do processo seletivo.

O sistema não representa uma plataforma de recrutamento completa e não contempla o gerenciamento de pessoas candidatas ou etapas de seleção.

## 2. Cadastro e gerenciamento de informações

As regras desta seção estabelecem os requisitos para criação, estruturação, validação e apresentação dos registros.

| ID | Regra de negócio | Descrição e comportamento esperado |
|---|---|---|
| RN-001 | Campos obrigatórios | O cadastro exige o preenchimento dos campos cargo/título, empresa e descrição da vaga. Os valores devem ser aparados nas extremidades antes da gravação. |
| RN-002 | Campos complementares | Área, localização, tipo de contratação, modalidade, salário, prazo, responsabilidades, requisitos, benefícios e observações são campos opcionais. |
| RN-003 | Limites de caracteres | O formulário estabelece os seguintes limites: cargo (120), empresa (120), área (80), localização (120), salário (100), descrição (3.000), responsabilidades (2.000), requisitos (2.000), benefícios (1.000) e observações (2.000 caracteres). |
| RN-004 | Representação da remuneração | O salário é armazenado como texto livre. O sistema não realiza interpretação de moeda, periodicidade ou cálculo de faixas salariais. |
| RN-005 | Tipos de contratação | As opções disponíveis são CLT, PJ, estágio, jovem aprendiz, temporário, freelancer e outro/não informado. |
| RN-006 | Modalidades de trabalho | As modalidades disponíveis são presencial, híbrido e remoto. |
| RN-007 | Prazo para candidatura | A data limite é opcional e registrada como uma string de data. Durante a importação, não é realizada validação semântica do formato dessa informação. |
| RN-008 | Identificação dos registros | Cada oportunidade possui um identificador gerado pela aplicação. Os IDs devem ser únicos dentro da lista. Não existe restrição de unicidade para cargo ou empresa. |
| RN-009 | Armazenamento de observações | As observações são armazenadas junto ao registro e disponibilizadas na visualização detalhada. Não são publicadas em plataformas externas, mas permanecem acessíveis a qualquer pessoa que utilize o mesmo perfil do navegador. |

### 2.1. Estrutura e validação dos registros

O sistema diferencia os campos obrigatórios dos complementares para permitir o cadastramento de oportunidades com diferentes níveis de detalhamento.

A validação do formulário deve respeitar os limites definidos, enquanto os dados importados devem atender às regras específicas de integridade estabelecidas para arquivos de backup.

## 3. Situação e acompanhamento

As regras desta seção definem os estados disponíveis e os comportamentos relacionados à atualização e à manutenção das oportunidades.

| ID | Regra de negócio | Descrição e comportamento esperado |
|---|---|---|
| RN-010 | Situações permitidas | O modelo de dados aceita exclusivamente os valores `aberta`, `pausada` e `encerrada`. |
| RN-011 | Significado das situações | Aberta representa uma oportunidade que está recebendo candidaturas; pausada representa uma oportunidade temporariamente suspensa; encerrada representa um processo concluído ou cancelado. |
| RN-012 | Alteração de situação | A situação pode ser modificada diretamente no cartão ou durante a edição do registro. Não existe sequência obrigatória de transições. |
| RN-013 | Atualização de registros | A edição deve modificar o registro existente, preservando seu identificador original. |
| RN-014 | Exclusão de registros | A exclusão exige confirmação explícita. Após a confirmação, o registro é removido da lista e a alteração é encaminhada ao armazenamento local. Não existe funcionalidade de desfazer. |
| RN-015 | Apresentação dos detalhes | Os cartões apresentam informações resumidas. A descrição completa, responsabilidades, requisitos, benefícios, observações e prazo ficam disponíveis na seção expansível de detalhes. |

### 3.1. Integridade do acompanhamento

A alteração de situação não deve gerar um novo registro nem modificar o identificador da oportunidade.

Os indicadores apresentados no painel devem refletir a situação atualmente armazenada, independentemente do histórico de alterações, uma vez que não existe mecanismo de auditoria de transições.

## 4. Pesquisa e indicadores

As regras desta seção estabelecem os critérios de localização das oportunidades e os cálculos utilizados na apresentação dos indicadores gerenciais.

| ID | Regra de negócio | Descrição e comportamento esperado |
|---|---|---|
| RN-016 | Campos pesquisáveis | A pesquisa considera cargo, empresa, área, localização, salário, descrição, responsabilidades, requisitos, benefícios e observações. |
| RN-017 | Comparação textual | A pesquisa não diferencia letras maiúsculas de minúsculas, mas não realiza normalização de acentos. |
| RN-018 | Combinação de filtros | Os filtros de situação e modalidade são aplicados simultaneamente à pesquisa textual. Os resultados devem atender a todos os critérios ativos. |
| RN-019 | Cálculo dos totalizadores | O total de oportunidades e as quantidades por situação são calculados considerando todos os registros, independentemente da pesquisa ou dos filtros aplicados. |
| RN-020 | Percentual de vagas abertas | O percentual é calculado pela relação entre vagas abertas e total de oportunidades, multiplicada por 100 e arredondada para o inteiro mais próximo. Na ausência de registros, o resultado é 0%. |

### 4.1. Fórmula dos indicadores

O percentual de vagas abertas utiliza a seguinte expressão:

`Percentual de vagas abertas = (Quantidade de vagas abertas / Total de vagas) × 100`

O resultado deve ser arredondado para um número inteiro.

Quando o total de oportunidades for igual a zero, o sistema deverá apresentar `0%`, evitando divisão por zero.

## 5. Persistência e gerenciamento de dados

As regras desta seção definem o armazenamento local, a recuperação dos registros, a sincronização entre abas e os procedimentos de backup.

| ID | Regra de negócio | Descrição e comportamento esperado |
|---|---|---|
| RN-021 | Armazenamento local | Os registros são persistidos no `localStorage`, utilizando a chave `controleVagasEmprego_v1`. |
| RN-022 | Dados de demonstração | Quando a chave de armazenamento não existe, a aplicação carrega quatro oportunidades de demonstração em memória. Esses registros são gravados quando ocorre uma alteração. Uma lista vazia (`[]`) armazenada é considerada válida e não deve ser substituída pelos exemplos. |
| RN-023 | Isolamento de origem | Os dados pertencem ao perfil do navegador e à origem da aplicação. Não existe sincronização automática entre dispositivos, perfis, navegadores ou domínios diferentes. |
| RN-024 | Sincronização entre abas | Alterações realizadas em outras abas da mesma origem devem ser reconhecidas por meio do evento `storage`. |
| RN-025 | Exportação de dados | A exportação gera um arquivo JSON contendo a lista atual de oportunidades, utilizando o padrão de nome `controle-de-vagas-AAAA-MM-DD.json`. |
| RN-026 | Importação substitutiva | A importação de um arquivo válido substitui integralmente a lista atual, mediante confirmação. Não existe mesclagem automática de registros. |
| RN-027 | Importação de lista vazia | O array `[]` é considerado válido. Após a confirmação, todos os registros existentes são removidos. |
| RN-028 | Validação de arquivos importados | O sistema rejeita arquivos JSON inválidos, registros sem ID do tipo string ou number, cargo ou empresa vazios, situações desconhecidas, IDs duplicados, valores inválidos nos campos enumerados de contratação e modalidade e campos textuais opcionais com tipos diferentes de string. |
| RN-029 | Normalização de dados importados | Campos textuais opcionais ausentes são convertidos para `""`. Tipo de contratação ausente assume `outro`, enquanto modalidade ausente assume `presencial`. Os limites de caracteres do formulário não são reaplicados durante a importação. |
| RN-030 | Preservação da chave legada | A chave `controleVagas`, utilizada pela versão anterior de estacionamento, não é sobrescrita nem migrada automaticamente. |
| RN-031 | Tratamento de falhas de gravação | Quando ocorre falha no acesso ao `localStorage`, a aplicação deve informar o problema. Alterações mantidas apenas em memória não devem ser consideradas persistidas. |

### 5.1. Política de persistência

O armazenamento local constitui o mecanismo principal de manutenção dos dados.

A disponibilidade dos registros depende da preservação dos dados do navegador. A aplicação não disponibiliza recuperação automática de informações removidas ou perdidas.

### 5.2. Política de importação

A importação deve respeitar a integridade estrutural dos dados e a confirmação explícita da operação.

A validação deve ocorrer antes da substituição da lista atual, garantindo que arquivos rejeitados não provoquem alterações nos registros existentes.

### 5.3. Política de exportação

O arquivo exportado representa uma cópia dos registros existentes no momento da operação.

A responsabilidade pelo armazenamento seguro e pela manutenção de cópias externas é do usuário.

## 6. Privacidade e restrições funcionais

As regras desta seção documentam os limites de segurança, privacidade e funcionalidades da arquitetura atual.

| ID | Regra de negócio | Descrição e comportamento esperado |
|---|---|---|
| RN-032 | Ausência de servidor de dados | A aplicação não envia registros de oportunidades, salários ou observações para APIs ou serviços de armazenamento em nuvem. |
| RN-033 | Ausência de autenticação | O sistema não possui login, autorização ou isolamento de dados por usuário. As informações armazenadas no `localStorage` não possuem criptografia própria. |
| RN-034 | Dependências externas | Google Fonts e Font Awesome são recursos externos carregados pela internet. A aplicação não transmite a lista de oportunidades a esses recursos. |
| RN-035 | Limites funcionais | A aplicação não contempla publicação de anúncios, gerenciamento de candidatos, currículos, candidaturas, entrevistas, contratações ou histórico de alterações. |

### 6.1. Considerações de segurança

O armazenamento local não deve ser considerado um mecanismo de proteção de informações confidenciais.

O acesso ao mesmo perfil do navegador permite visualizar os registros armazenados, incluindo observações internas.

Consequentemente, a aplicação deve ser utilizada exclusivamente para informações compatíveis com seu modelo de armazenamento e suas limitações de acesso.

## 7. Rastreabilidade técnica

As regras de negócio estão associadas aos principais componentes responsáveis pela implementação do sistema.

| Componente | Responsabilidade |
|---|---|
| `index.html` | Estrutura dos formulários, definição dos campos e validações nativas. |
| `js/script.js` | Gerenciamento dos registros, normalização, validações, pesquisa, filtros, indicadores, persistência e operações de backup. |
| `css/style.css` | Apresentação visual, organização dos componentes e estilos da interface. |

### 7.1. Documentos relacionados

Para garantir a consistência entre requisitos, implementação e utilização do sistema, consulte também:

- [Guia do usuário](GUIA_DO_USUARIO.md) — procedimentos operacionais e utilização das funcionalidades.
- [Histórias de usuário](HISTORIAS_DE_USUARIO.md) — requisitos funcionais e critérios de aceite.
- [Guia técnico](GUIA_TECNICO.md) — arquitetura, estrutura do projeto, armazenamento e validação técnica.
- [Histórico e decisões](HISTORICO_E_DECISOES.md) — evolução do produto e justificativas das decisões de implementação.

---

**Controle de Vagas | Versão 2.0**

Documento de referência para definição, validação e manutenção das regras de negócio vigentes do produto.