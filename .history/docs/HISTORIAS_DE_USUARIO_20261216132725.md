# Histórias de usuário

Necessidades funcionais da versão 2.0 descritas na perspectiva de quem organiza vagas de emprego. Cada história tem critérios verificáveis e ligações às [regras de negócio](REGRAS_DE_NEGOCIO.md).

> **Versão:** 2.0 · **Público:** produto e qualidade · **Situação:** histórias correspondentes ao escopo já implementado

## Sumário

- [US-001 — Registrar uma oportunidade](#us-001--registrar-uma-oportunidade)
- [US-002 — Consultar os detalhes](#us-002--consultar-os-detalhes)
- [US-003 — Acompanhar a situação](#us-003--acompanhar-a-situação)
- [US-004 — Localizar oportunidades](#us-004--localizar-oportunidades)
- [US-005 — Editar uma oportunidade](#us-005--editar-uma-oportunidade)
- [US-006 — Excluir uma oportunidade](#us-006--excluir-uma-oportunidade)
- [US-007 — Manter os dados localmente](#us-007--manter-os-dados-localmente)
- [US-008 — Fazer backup e restaurar](#us-008--fazer-backup-e-restaurar)
- [US-009 — Entender o resumo do recrutamento](#us-009--entender-o-resumo-do-recrutamento)
- [Matriz de rastreabilidade](#matriz-de-rastreabilidade)

## US-001 — Registrar uma oportunidade

**Como** pessoa responsável por organizar vagas,  
**quero** registrar uma oportunidade com cargo, empresa, descrição e informações complementares,  
**para** manter os dados necessários do processo seletivo em um só lugar.

**Regras relacionadas:** RN-001 a RN-009, RN-021.

### Critérios de aceite

1. **Dado** o formulário aberto, **quando** cargo, empresa ou descrição estiver vazio e a pessoa tentar enviar, **então** o navegador impede o envio.
2. **Dado** que os três campos obrigatórios foram preenchidos, **quando** a pessoa cadastrar a vaga, **então** a oportunidade aparece na lista e os campos informados são mantidos.
3. **Dado** que salário, requisitos, benefícios ou observações não foram preenchidos, **quando** a pessoa salvar uma oportunidade válida, **então** o cadastro é aceito.
4. **Dado** que um campo atingiu seu limite de caracteres, **quando** a pessoa continuar digitando, **então** o formulário respeita o limite definido para aquele campo.

## US-002 — Consultar os detalhes

**Como** pessoa que revisa oportunidades,  
**quero** consultar a descrição completa, responsabilidades, requisitos, benefícios, observações e prazo,  
**para** compreender a vaga sem abrir ou editar o formulário.

**Regras relacionadas:** RN-002, RN-004 a RN-007, RN-009, RN-015.

### Critérios de aceite

1. **Dado** um cartão de vaga, **quando** a pessoa expandir **Ver descrição completa e observações**, **então** os detalhes preenchidos são apresentados.
2. **Dado** um campo opcional sem valor, **quando** os detalhes forem expandidos, **então** o sistema não inventa um valor para esse campo.
3. **Dado** que a vaga tem texto digitado pelo usuário, **quando** ele aparece no cartão ou nos detalhes, **então** é exibido como texto, não interpretado como HTML.

## US-003 — Acompanhar a situação

**Como** pessoa responsável pelo recrutamento,  
**quero** marcar uma vaga como aberta, em pausa ou encerrada,  
**para** identificar rapidamente o estado atual do processo seletivo.

**Regras relacionadas:** RN-010 a RN-012, RN-019, RN-020.

### Critérios de aceite

1. **Dado** um cartão de vaga, **quando** a pessoa escolher uma situação, **então** o cartão e os indicadores refletem a nova situação.
2. **Dado** que a situação foi alterada, **quando** a lista for recarregada e o armazenamento local estiver disponível, **então** a alteração permanece.
3. **Dado** que uma vaga está em qualquer situação válida, **quando** a pessoa selecionar outra situação válida, **então** a mudança é permitida sem exigir uma sequência específica de transições.

## US-004 — Localizar oportunidades

**Como** pessoa que consulta a lista,  
**quero** pesquisar por palavras e filtrar por situação e modalidade,  
**para** encontrar as oportunidades relevantes com rapidez.

**Regras relacionadas:** RN-016 a RN-018.

### Critérios de aceite

1. **Dado** um termo de busca, **quando** ele existir em um dos campos pesquisáveis, **então** as vagas correspondentes são exibidas sem diferenciar maiúsculas de minúsculas.
2. **Dado** filtros de situação e modalidade selecionados, **quando** a lista for exibida, **então** cada resultado corresponde ao termo e a todos os filtros ativos.
3. **Dado** que nenhum registro corresponde à busca ou aos filtros, **quando** a lista for atualizada, **então** o estado vazio orienta a pessoa a rever a pesquisa.
4. **Dado** que há filtros ativos, **quando** o painel atualizar os indicadores, **então** os totais continuam baseados na lista completa, não apenas nos cartões filtrados.

## US-005 — Editar uma oportunidade

**Como** pessoa responsável pelo cadastro,  
**quero** corrigir ou atualizar uma vaga existente,  
**para** manter seus dados atuais sem criar outro registro.

**Regras relacionadas:** RN-001 a RN-009, RN-013, RN-021.

### Critérios de aceite

1. **Dado** um cartão existente, **quando** a pessoa selecionar **Editar**, **então** o formulário abre preenchido com os valores atuais.
2. **Dado** que a pessoa salvou alterações válidas, **quando** o formulário for enviado, **então** o registro original é atualizado e seu ID é preservado.
3. **Dado** que a pessoa fecha ou cancela a edição, **quando** nenhuma alteração for salva, **então** os dados persistidos permanecem inalterados.

## US-006 — Excluir uma oportunidade

**Como** pessoa responsável pela lista,  
**quero** remover vagas que não devem mais ser acompanhadas,  
**para** manter a lista organizada.

**Regras relacionadas:** RN-014, RN-021.

### Critérios de aceite

1. **Dado** que a pessoa seleciona **Excluir**, **quando** a confirmação for cancelada, **então** a vaga permanece na lista.
2. **Dado** que a pessoa confirma a exclusão, **quando** a operação termina, **então** a vaga deixa a lista e o estado local é atualizado.
3. **Dado** que uma vaga foi excluída, **quando** for necessário recuperá-la, **então** a pessoa precisa importar um backup que contenha esse registro; não existe desfazer.

## US-007 — Manter os dados localmente

**Como** pessoa que usa a aplicação,  
**quero** que minhas alterações sejam salvas no navegador,  
**para** continuar o trabalho após recarregar a página sem depender de um servidor.

**Regras relacionadas:** RN-021 a RN-024, RN-031 a RN-033.

### Critérios de aceite

1. **Dado** que o armazenamento local está disponível, **quando** uma alteração for concluída, **então** a lista é gravada no `localStorage`.
2. **Dado** que a página é reaberta na mesma origem e perfil, **quando** os dados locais forem válidos, **então** a lista é carregada novamente.
3. **Dado** que outra aba da mesma origem salva uma lista válida, **quando** o navegador emitir o evento `storage`, **então** a aba atual atualiza sua lista.
4. **Dado** que o armazenamento falha, **quando** a aplicação tenta gravar, **então** uma mensagem de falha é apresentada; a pessoa não deve considerar a alteração como persistida.

## US-008 — Fazer backup e restaurar

**Como** pessoa responsável pelos registros,  
**quero** exportar uma cópia e restaurar uma lista de oportunidades,  
**para** proteger os dados e transportá-los entre origens ou dispositivos.

**Regras relacionadas:** RN-025 a RN-030.

### Critérios de aceite

1. **Dado** o estado atual da aplicação, **quando** a pessoa exportar, **então** o navegador baixa um arquivo JSON com a lista de oportunidades.
2. **Dado** um backup JSON válido, **quando** a pessoa confirmar a importação, **então** a lista atual é substituída pelos registros normalizados do arquivo.
3. **Dado** um JSON malformado ou registros inválidos, **quando** a pessoa tentar importar, **então** a aplicação rejeita o arquivo e preserva a lista atual.
4. **Dado** um backup contendo `[]`, **quando** a pessoa confirmar a importação, **então** todos os registros atuais são removidos.
5. **Dado** que a pessoa cancela a confirmação de importação, **quando** a operação é interrompida, **então** a lista atual permanece inalterada.

## US-009 — Entender o resumo do recrutamento

**Como** pessoa que acompanha as oportunidades,  
**quero** ver totais e distribuição por situação,  
**para** entender rapidamente quantas vagas estão em andamento.

**Regras relacionadas:** RN-019 e RN-020.

### Critérios de aceite

1. **Dado** qualquer conjunto de oportunidades, **quando** o painel for exibido, **então** mostra o total e as quantidades abertas, em pausa e encerradas.
2. **Dado** que existam vagas, **quando** o percentual for calculado, **então** representa a fração de vagas abertas sobre o total e é arredondado para um inteiro.
3. **Dado** que a lista está vazia, **quando** o painel for exibido, **então** o percentual é `0%`.

## Matriz de rastreabilidade

| História | Regras relacionadas | Parte principal da aplicação |
|---|---|---|
| US-001 | RN-001–RN-009, RN-021 | Formulário de cadastro |
| US-002 | RN-002, RN-004–RN-007, RN-009, RN-015 | Detalhes expansíveis do cartão |
| US-003 | RN-010–RN-012, RN-019–RN-020 | Seletor de situação e painel |
| US-004 | RN-016–RN-018 | Pesquisa e filtros |
| US-005 | RN-001–RN-009, RN-013, RN-021 | Modal de edição |
| US-006 | RN-014, RN-021 | Exclusão com confirmação |
| US-007 | RN-021–RN-024, RN-031–RN-033 | `localStorage` e sincronização entre abas |
| US-008 | RN-025–RN-030 | Exportação e importação JSON |
| US-009 | RN-019–RN-020 | Indicadores e gráfico de situação |

## Fora destas histórias

Não são requisitos implementados: criar contas, compartilhar vagas entre dispositivos, publicar anúncios, cadastrar candidatos, guardar currículos, acompanhar entrevistas ou registrar contratação. Para limites e decisões, consulte [Histórico e decisões](HISTORICO_E_DECISOES.md) e o [Guia técnico](GUIA_TECNICO.md).
