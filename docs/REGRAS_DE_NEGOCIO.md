# Regras de negócio

Registro das regras observáveis da versão 2.0 do Controle de Vagas. Estas regras descrevem o produto existente; não implicam publicação de anúncios nem gestão de candidaturas.

> **Versão:** 2.0 · **Público:** produto, recrutamento, qualidade e desenvolvimento · **Status:** regras vigentes

## Sumário

- [Escopo](#escopo)
- [Cadastro e conteúdo](#cadastro-e-conteúdo)
- [Situação e acompanhamento](#situação-e-acompanhamento)
- [Pesquisa e indicadores](#pesquisa-e-indicadores)
- [Persistência e backup](#persistência-e-backup)
- [Privacidade e limites](#privacidade-e-limites)
- [Rastreabilidade](#rastreabilidade)

## Escopo

O sistema mantém registros de oportunidades de emprego no navegador. Cada registro contém informações da vaga; não representa uma pessoa candidata, candidatura ou etapa de entrevista.

## Cadastro e conteúdo

| ID | Regra | Comportamento vigente |
|---|---|---|
| RN-001 | Dados mínimos para cadastrar | Cargo/título, empresa e descrição são obrigatórios no formulário. Valores são aparados nas extremidades antes de serem salvos. |
| RN-002 | Informações complementares | Área, localização, tipo de contratação, modalidade, salário, prazo, responsabilidades, requisitos, benefícios e observações podem ficar vazios. |
| RN-003 | Limites no formulário | Cargo 120, empresa 120, área 80, localização 120, salário 100, descrição 3.000, responsabilidades 2.000, requisitos 2.000, benefícios 1.000 e observações 2.000 caracteres. |
| RN-004 | Remuneração | Salário é texto livre; a aplicação não interpreta moeda, periodicidade nem faixa. Exemplos: `R$ 4.000 a R$ 5.500`, `R$ 35 por hora` ou `A combinar`. |
| RN-005 | Tipos de contratação | O formulário oferece CLT, PJ, estágio, jovem aprendiz, temporário, freelancer e outro/não informado. |
| RN-006 | Modalidades | O formulário oferece presencial, híbrido e remoto. |
| RN-007 | Prazo de candidatura | A data limite é opcional. O formulário gera uma string de data; a importação não verifica semanticamente o formato dessa string. |
| RN-008 | Identidade do registro | Cada vaga tem um ID gerado pela aplicação. IDs precisam ser únicos na lista. Títulos iguais são permitidos; não há regra de unicidade por cargo ou empresa. |
| RN-009 | Observações | As observações são armazenadas e exibidas nos detalhes do cartão. A aplicação não as publica em portais, mas qualquer pessoa com acesso ao mesmo perfil do navegador pode visualizá-las. |

## Situação e acompanhamento

| ID | Regra | Comportamento vigente |
|---|---|---|
| RN-010 | Situações disponíveis | `aberta`, `pausada` e `encerrada` são os únicos valores aceitos pelo modelo de dados. |
| RN-011 | Significado da situação | Aberta indica que a vaga está recebendo candidaturas; em pausa indica suspensão temporária; encerrada indica processo concluído ou cancelado. |
| RN-012 | Alteração de situação | A situação pode ser alterada diretamente no cartão ou no formulário de edição. Não há transição obrigatória entre os estados. |
| RN-013 | Edição | Editar atualiza o mesmo registro e preserva seu ID. |
| RN-014 | Exclusão | Excluir requer confirmação. Após a confirmação, o registro é removido da lista e salvo; não há função de desfazer. |
| RN-015 | Detalhamento | O cartão mostra um resumo; descrição, responsabilidades, requisitos, benefícios, observações e prazo podem ser consultados na seção expansível. |

## Pesquisa e indicadores

| ID | Regra | Comportamento vigente |
|---|---|---|
| RN-016 | Campos pesquisáveis | Busca por cargo, empresa, área, localização, salário, descrição, responsabilidades, requisitos, benefícios e observações. |
| RN-017 | Comparação textual | A busca ignora diferenças entre maiúsculas e minúsculas, mas não normaliza acentos. |
| RN-018 | Filtros combinados | Os filtros de situação e modalidade são aplicados em conjunto com a busca; um cartão deve corresponder a todos os critérios ativos. |
| RN-019 | Totalizadores | Total, abertas, em pausa e encerradas são calculados sobre todas as vagas, sem considerar busca ou filtros ativos. |
| RN-020 | Percentual de vagas abertas | `abertas / total × 100`, arredondado ao inteiro mais próximo. Se não houver vagas, o percentual é 0%. |

## Persistência e backup

| ID | Regra | Comportamento vigente |
|---|---|---|
| RN-021 | Armazenamento local | A lista é gravada no `localStorage` sob a chave `controleVagasEmprego_v1`. |
| RN-022 | Dados de demonstração | Se a chave não existir, quatro oportunidades de demonstração são carregadas em memória. Elas são gravadas quando ocorrer uma alteração; uma lista salva vazia (`[]`) não volta a exibir exemplos. |
| RN-023 | Isolamento de origem | Dados pertencem ao perfil do navegador e à origem da aplicação. Não há sincronização entre dispositivos, perfis, navegadores ou domínios. |
| RN-024 | Sincronização de abas | Alterações são refletidas em outras abas que compartilham a mesma origem por meio do evento `storage`. |
| RN-025 | Exportação | O backup é uma lista JSON do estado atual. A aplicação gera arquivo com nome `controle-de-vagas-AAAA-MM-DD.json`. |
| RN-026 | Importação substitutiva | Importar um JSON válido substitui a lista inteira após confirmação. Não há mesclagem automática. |
| RN-027 | Importação vazia | O array `[]` é válido; após confirmação, remove todos os registros atuais. |
| RN-028 | Validação de importação | Rejeitar JSON inválido, item sem ID string/number, título ou empresa vazios, situação desconhecida, IDs duplicados, enum de contratação/modalidade desconhecido ou campo textual opcional com tipo diferente de string. |
| RN-029 | Normalização de importação | Campos textuais opcionais ausentes tornam-se `""`; contratação ausente torna-se `outro`; modalidade ausente torna-se `presencial`. Limites de comprimento do formulário não são reaplicados na importação. |
| RN-030 | Chave legada | A chave `controleVagas` da versão de estacionamento não é sobrescrita nem migrada automaticamente. |
| RN-031 | Falha de gravação | Se `localStorage` falhar, a aplicação informa o erro. A mudança pode permanecer apenas em memória e não deve ser considerada persistida. |

## Privacidade e limites

| ID | Regra | Comportamento vigente |
|---|---|---|
| RN-032 | Sem servidor de dados | A aplicação não envia vagas, salários ou observações para uma API ou serviço em nuvem. |
| RN-033 | Sem autenticação | Não há login, autorização ou isolamento por usuário. O `localStorage` não é criptografado. |
| RN-034 | Recursos externos | Google Fonts e Font Awesome são carregados pela internet. Esses recursos visuais não recebem a lista de vagas por meio da aplicação. |
| RN-035 | Escopo funcional | Não há publicação de anúncio, gestão de candidato, currículo, candidatura, entrevista, contratação ou histórico de alterações. |

## Rastreabilidade

As regras são implementadas principalmente em `frontend/index.html` (campos e validação nativa), `frontend/js/script.js` (normalização, estado, pesquisa, métricas e armazenamento) e `frontend/css/style.css` (apresentação).

Para cenários de uso e critérios de aceite associados às regras, consulte [Histórias de usuário](HISTORIAS_DE_USUARIO.md). Para o procedimento operacional, consulte o [Guia do usuário](GUIA_DO_USUARIO.md).
