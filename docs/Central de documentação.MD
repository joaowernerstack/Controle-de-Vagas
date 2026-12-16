Claro! Segue em código Markdown (README.md), pronto para copiar e colar:

markdown

# Central de Documentação

Documentação oficial do **Controle de Vagas**, um sistema estático desenvolvido para o gerenciamento e a organização local de oportunidades de emprego.

> **Versão documentada:** 2.0  
> **Idioma:** Português (Brasil)

## Documentação por necessidade

| Documento | Público-alvo | Finalidade |
|---|---|---|
| [Guia do usuário](GUIA_DO_USUARIO.md) | Recrutamento e operação | Aprender a cadastrar, editar, pesquisar e atualizar vagas, além de conhecer os recursos de proteção e backup dos dados. |
| [Regras de negócio](REGRAS_DE_NEGOCIO.md) | Produto, operação e desenvolvimento | Consultar as regras de negócio identificadas e compreender os comportamentos esperados do sistema. |
| [Histórias de usuário](HISTORIAS_DE_USUARIO.md) | Produto e qualidade | Conhecer as necessidades atendidas pelo sistema e seus respectivos critérios de aceite verificáveis. |
| [Guia técnico](GUIA_TECNICO.md) | Desenvolvimento e manutenção | Conhecer a arquitetura, o modelo de dados, os procedimentos de execução, a validação e o checklist de testes. |
| [Histórico e decisões](HISTORICO_E_DECISOES.md) | Todas as pessoas envolvidas | Acompanhar a evolução do projeto, as mudanças de escopo e as decisões de produto registradas. |

## Ordem recomendada de leitura

A sequência de leitura pode variar conforme o objetivo:

- **Primeiro acesso:** Guia do usuário → Regras de negócio.
- **Planejamento e validação:** Histórias de usuário → Regras de negócio → Guia técnico.
- **Manutenção e alterações no código:** Guia técnico → Regras de negócio → Histórias de usuário.
- **Consulta ao contexto da versão atual:** Histórico e decisões.

## Escopo da documentação

Esta documentação representa o comportamento da versão atual do **Controle de Vagas**, contemplando as funcionalidades efetivamente implementadas:

- Cadastro e gerenciamento local de vagas de emprego.
- Registro de informações complementares.
- Atualização e acompanhamento da situação das vagas.
- Exibição de indicadores.
- Pesquisa e aplicação de filtros.
- Exportação e importação de dados por meio de backup em formato JSON.

### Funcionalidades fora do escopo atual

Os documentos não apresentam funcionalidades futuras ou não implementadas como requisitos existentes do sistema.

Permanecem fora do escopo da versão atual:

- Cadastro e gerenciamento de candidatos.
- Armazenamento e gerenciamento de currículos.
- Controle de etapas de entrevistas e processos seletivos.
- Publicação de anúncios de vagas.
- Gerenciamento de contas e usuários.
- Colaboração e sincronização de dados entre dispositivos.

> **Importante:** A documentação deve permanecer alinhada ao código-fonte. Sempre que uma funcionalidade for implementada, removida ou modificada, os documentos relacionados deverão ser revisados para refletir o comportamento real do sistema.