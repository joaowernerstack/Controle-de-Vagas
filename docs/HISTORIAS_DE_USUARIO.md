# Histórias de Usuário

Este documento especifica os requisitos funcionais do **Controle de Vagas — versão 2.0**, organizados sob a perspectiva dos usuários do sistema.

As histórias de usuário descrevem as funcionalidades contempladas no escopo atual do produto e estabelecem critérios de aceite objetivos, verificáveis e vinculados às respectivas regras de negócio.

> **Versão:** 2.0  
> **Classificação:** Especificação funcional  
> **Público-alvo:** Produto, desenvolvimento e qualidade de software  
> **Status:** Implementado

## Sumário

- [US-001 — Cadastro de oportunidades](#us-001--cadastro-de-oportunidades)
- [US-002 — Consulta de oportunidades](#us-002--consulta-de-oportunidades)
- [US-003 — Gerenciamento de situações](#us-003--gerenciamento-de-situações)
- [US-004 — Pesquisa e filtragem](#us-004--pesquisa-e-filtragem)
- [US-005 — Edição de oportunidades](#us-005--edição-de-oportunidades)
- [US-006 — Exclusão de oportunidades](#us-006--exclusão-de-oportunidades)
- [US-007 — Persistência local de dados](#us-007--persistência-local-de-dados)
- [US-008 — Exportação e importação de dados](#us-008--exportação-e-importação-de-dados)
- [US-009 — Indicadores gerenciais](#us-009--indicadores-gerenciais)
- [Matriz de rastreabilidade](#matriz-de-rastreabilidade)
- [Restrições de escopo](#restrições-de-escopo)

---

## US-001 — Cadastro de oportunidades

**História**

Como responsável pelo gerenciamento de oportunidades,  
quero cadastrar vagas com informações profissionais e complementares,  
para centralizar os registros e manter os dados organizados.

**Regras de negócio relacionadas:** RN-001 a RN-009 e RN-021.

### Critérios de aceite

1. O sistema deve impedir o envio do formulário quando os campos obrigatórios — cargo, empresa e descrição — não estiverem preenchidos.
2. O sistema deve permitir o cadastramento quando todos os campos obrigatórios apresentarem valores válidos.
3. Os campos opcionais devem permitir o cadastro sem preenchimento.
4. O formulário deve respeitar os limites de caracteres estabelecidos para cada campo.
5. Após o cadastramento bem-sucedido, a oportunidade deve ser apresentada na listagem e seus dados devem ser persistidos no armazenamento local.

## US-002 — Consulta de oportunidades

**História**

Como usuário responsável pela consulta de vagas,  
quero visualizar as informações completas de uma oportunidade,  
para analisar seus requisitos e características sem acessar o formulário de edição.

**Regras de negócio relacionadas:** RN-002, RN-004 a RN-007, RN-009 e RN-015.

### Critérios de aceite

1. O sistema deve disponibilizar a visualização detalhada das informações por meio da opção **Ver descrição completa e observações**.
2. A visualização deve apresentar os dados complementares cadastrados, incluindo descrição, responsabilidades, requisitos, benefícios, observações e prazo.
3. Campos opcionais sem preenchimento não devem apresentar informações fictícias ou valores indevidos.
4. Os conteúdos informados pelo usuário devem ser renderizados como texto, sem execução ou interpretação de código HTML.

## US-003 — Gerenciamento de situações

**História**

Como responsável pelo acompanhamento das oportunidades,  
quero atualizar a situação de cada vaga,  
para manter o controle do andamento dos processos seletivos.

**Regras de negócio relacionadas:** RN-010 a RN-012, RN-019 e RN-020.

### Critérios de aceite

1. O sistema deve disponibilizar as situações: aberta, em pausa e encerrada.
2. A alteração da situação deve atualizar imediatamente a identificação apresentada no cartão e os indicadores correspondentes.
3. As alterações devem permanecer disponíveis após a atualização da página, desde que o armazenamento local esteja operacional.
4. O sistema deve permitir a transição entre quaisquer situações válidas, sem estabelecer uma sequência obrigatória.

## US-004 — Pesquisa e filtragem

**História**

Como usuário responsável pela consulta das oportunidades,  
quero pesquisar registros e aplicar filtros,  
para localizar vagas conforme critérios específicos.

**Regras de negócio relacionadas:** RN-016 a RN-018.

### Critérios de aceite

1. O mecanismo de pesquisa deve localizar oportunidades com base nos campos definidos como pesquisáveis.
2. A pesquisa deve ignorar diferenças entre letras maiúsculas e minúsculas.
3. O sistema deve permitir a aplicação simultânea dos filtros de situação e modalidade de trabalho.
4. Os resultados apresentados devem atender simultaneamente ao termo pesquisado e aos filtros selecionados.
5. Quando não houver resultados correspondentes, o sistema deve apresentar um estado vazio com orientação para revisão dos critérios.
6. Os indicadores gerenciais devem considerar a totalidade dos registros, independentemente dos filtros aplicados à listagem.

## US-005 — Edição de oportunidades

**História**

Como responsável pela manutenção dos registros,  
quero editar oportunidades cadastradas,  
para atualizar informações sem gerar registros duplicados.

**Regras de negócio relacionadas:** RN-001 a RN-009, RN-013 e RN-021.

### Critérios de aceite

1. A opção **Editar** deve disponibilizar o formulário preenchido com as informações atualmente registradas.
2. O sistema deve validar os campos obrigatórios durante o processo de atualização.
3. Após a confirmação das alterações, o registro original deve ser atualizado, preservando seu identificador.
4. O cancelamento da edição deve preservar integralmente os dados anteriormente persistidos.

## US-006 — Exclusão de oportunidades

**História**

Como responsável pela administração da listagem,  
quero excluir oportunidades que não precisam mais ser acompanhadas,  
para manter a base de registros atualizada.

**Regras de negócio relacionadas:** RN-014 e RN-021.

### Critérios de aceite

1. O sistema deve solicitar confirmação antes de executar a exclusão.
2. Caso a operação seja cancelada, o registro deve permanecer inalterado.
3. Após a confirmação, a oportunidade deve ser removida da listagem e do armazenamento local.
4. O sistema não deve disponibilizar funcionalidade de desfazer a exclusão.
5. A recuperação de um registro excluído deve ocorrer exclusivamente mediante importação de um backup que contenha a respectiva oportunidade.

## US-007 — Persistência local de dados

**História**

Como usuário da aplicação,  
quero que os registros sejam armazenados localmente no navegador,  
para preservar as informações entre diferentes acessos sem depender de infraestrutura de servidor.

**Regras de negócio relacionadas:** RN-021 a RN-024 e RN-031 a RN-033.

### Critérios de aceite

1. O sistema deve persistir as alterações no `localStorage` após operações válidas.
2. Ao iniciar a aplicação, os registros válidos devem ser recuperados do armazenamento local.
3. A persistência deve respeitar a origem e o perfil do navegador utilizados no acesso.
4. Alterações realizadas em outras abas da mesma origem devem ser reconhecidas por meio do evento `storage`.
5. Em caso de falha de armazenamento, o sistema deve apresentar uma indicação explícita de erro.
6. Uma operação cuja persistência tenha falhado não deve ser apresentada ao usuário como efetivamente salva.

## US-008 — Exportação e importação de dados

**História**

Como responsável pela integridade dos registros,  
quero exportar e importar arquivos de backup,  
para preservar os dados e possibilitar sua restauração em outro ambiente compatível.

**Regras de negócio relacionadas:** RN-025 a RN-030.

### Critérios de aceite

1. O sistema deve permitir a exportação da lista de oportunidades em formato JSON.
2. O arquivo exportado deve conter os registros existentes no momento da operação.
3. A importação deve validar a estrutura do arquivo e a integridade dos registros antes de substituir os dados atuais.
4. Arquivos malformados ou com registros inválidos devem ser rejeitados, sem alteração da lista atualmente armazenada.
5. A importação de um arquivo válido deve substituir integralmente a lista atual pelos registros importados.
6. A importação de uma lista vazia (`[]`) deve ser aceita e resultar na remoção de todos os registros existentes.
7. O cancelamento da confirmação de importação deve preservar integralmente os dados atuais.

## US-009 — Indicadores gerenciais

**História**

Como responsável pelo acompanhamento das oportunidades,  
quero visualizar indicadores consolidados por situação,  
para avaliar a distribuição dos registros e acompanhar o volume de vagas abertas.

**Regras de negócio relacionadas:** RN-019 e RN-020.

### Critérios de aceite

1. O painel deve apresentar o total de oportunidades cadastradas.
2. O painel deve apresentar a quantidade de vagas abertas, em pausa e encerradas.
3. O percentual de vagas abertas deve ser calculado considerando a relação entre vagas abertas e total de oportunidades cadastradas.
4. O percentual apresentado deve ser arredondado para um número inteiro.
5. Quando não existirem oportunidades cadastradas, o percentual deve apresentar o valor `0%`.
6. Os indicadores devem permanecer independentes dos critérios de pesquisa e filtragem aplicados à listagem.

---

## Matriz de rastreabilidade

A matriz relaciona os requisitos funcionais às regras de negócio e aos respectivos componentes da aplicação.

| ID | Requisito funcional | Regras relacionadas | Componente |
|---|---|---|---|
| US-001 | Cadastro de oportunidades | RN-001 a RN-009, RN-021 | Formulário de cadastro |
| US-002 | Consulta de oportunidades | RN-002, RN-004 a RN-007, RN-009, RN-015 | Visualização detalhada |
| US-003 | Gerenciamento de situações | RN-010 a RN-012, RN-019 e RN-020 | Cartões e indicadores |
| US-004 | Pesquisa e filtragem | RN-016 a RN-018 | Pesquisa e filtros |
| US-005 | Edição de oportunidades | RN-001 a RN-009, RN-013, RN-021 | Formulário de edição |
| US-006 | Exclusão de oportunidades | RN-014, RN-021 | Exclusão com confirmação |
| US-007 | Persistência local | RN-021 a RN-024, RN-031 a RN-033 | `localStorage` e sincronização entre abas |
| US-008 | Exportação e importação | RN-025 a RN-030 | Gerenciamento de backups JSON |
| US-009 | Indicadores gerenciais | RN-019 e RN-020 | Painel de indicadores |

## Restrições de escopo

As histórias descritas neste documento contemplam exclusivamente as funcionalidades implementadas na versão 2.0.

Não fazem parte dos requisitos funcionais atuais:

- Gerenciamento de usuários, contas ou autenticação.
- Controle de permissões de acesso.
- Cadastro e gerenciamento de candidatos.
- Armazenamento e gerenciamento de currículos.
- Gerenciamento de entrevistas e etapas de seleção.
- Registro de aprovações e contratações.
- Publicação de oportunidades em plataformas externas.
- Compartilhamento e sincronização remota de dados.
- Histórico de alterações dos registros.

Qualquer implementação futura dessas funcionalidades deverá ser precedida de definição de requisitos, atualização das regras de negócio e revisão da documentação técnica.

---

**Controle de Vagas | Versão 2.0**

Documento de especificação funcional destinado ao alinhamento entre produto, desenvolvimento e qualidade de software.

Minha recomendação: mantenha esse padrão nos demais documentos: identificação, objetivo, regras relacionadas, critérios verificáveis, rastreabilidade e restrições de escopo. Isso dá unidade e aparência de documentação profissional de software.