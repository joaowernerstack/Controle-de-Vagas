# Controle de Vagas

Aplicação web local para cadastrar e acompanhar oportunidades de emprego. Reúne as informações de cada cargo — descrição, remuneração, requisitos, benefícios, observações internas e situação — em uma interface simples, responsiva e sem dependência de servidor.

**[Abrir aplicação online](https://joaowernerstack.github.io/Controle-de-Vagas/)**

> **Importante:** os dados são gravados somente no navegador e dispositivo em uso. Exporte backups regularmente; não há sincronização em nuvem nem recuperação automática.

## Sumário

- [Visão geral](#visão-geral)
- [Começar a usar](#começar-a-usar)
- [Recursos](#recursos)
- [Documentação detalhada](#documentação-detalhada)
- [Tecnologias e estrutura](#tecnologias-e-estrutura)
- [Escopo](#escopo)

## Visão geral

O Controle de Vagas é voltado à organização de vagas de emprego e de seus processos seletivos. É apropriado para uso individual ou em uma equipe que compartilhe o mesmo navegador e dispositivo.

A aplicação não publica anúncios nem processa candidaturas. Ela não requer conta, banco de dados ou instalação de dependências.

## Começar a usar

### Opção 1: abrir o arquivo

1. Baixe ou clone o repositório.
2. Abra `index.html`, que fica na raiz do projeto, em um navegador atualizado. Também é possível dar dois cliques nesse arquivo no Explorador de Arquivos.
3. Clique em **Nova vaga**.
4. Preencha cargo, empresa e descrição — os campos obrigatórios — e salve.
5. Exporte um backup para guardar uma cópia dos registros.

Na primeira abertura são exibidas quatro oportunidades de demonstração. Edite ou exclua os exemplos antes de inserir os dados reais da equipe.

### Opção 2: servidor estático local

Se Python estiver instalado, execute no PowerShell, na raiz do repositório:

```powershell
python -m http.server 8000
```

Abra `http://localhost:8000`. Esse servidor serve apenas os arquivos estáticos; não cria API nem armazena os registros.

## Recursos

- Cadastro e edição de oportunidades e informações detalhadas.
- Registro da plataforma onde a vaga foi encontrada, como LinkedIn, Gupy ou Indeed.
- Alternância entre tema claro e escuro, com preferência salva no navegador.
- Situação aberta, em pausa ou encerrada, atualizável no cartão da vaga.
- Indicadores por situação e percentual de oportunidades abertas.
- Pesquisa textual e filtros por situação e modalidade de trabalho.
- Etapas do processo, próxima ação e retorno esperado em cada oportunidade.
- Data prevista para receber retorno sobre uma oportunidade.
- Filtro por etapa e duplicação rápida de registros.
- Exportação e importação de backup JSON com validação e confirmação de substituição.
- Persistência local, sincronização entre abas da mesma origem e layout responsivo.

## Documentação detalhada

Comece pela [Central de documentação](docs/Central%20de%20documenta%C3%A7%C3%A3o.MD) para escolher o guia conforme seu objetivo.

| Documento | Público | Conteúdo |
|---|---|---|
| [Guia do usuário](docs/GUIA_DO_USUARIO.md) | Recrutamento e operação | Campos, cadastro, edição, filtros, situações, backups, armazenamento e problemas comuns. |
| [Regras de negócio](docs/REGRAS_DE_NEGOCIO.md) | Produto, operação e qualidade | Regras identificadas (RN-001 a RN-035) e comportamento vigente. |
| [Histórias de usuário](docs/HISTORIAS_DE_USUARIO.md) | Produto e qualidade | Necessidades, critérios de aceite e rastreabilidade para regras e recursos. |
| [Guia técnico](docs/GUIA_TECNICO.md) | Desenvolvimento e manutenção | Arquitetura, modelo de dados, validação, execução, privacidade e checklist de testes. |
| [Histórico e decisões](docs/HISTORICO_E_DECISOES.md) | Todas as pessoas envolvidas | Evolução do escopo, compatibilidade e decisões que explicam a versão atual. |

## Tecnologias e estrutura

O projeto usa HTML, CSS e JavaScript nativos. `localStorage` guarda os dados; Google Fonts e Font Awesome fornecem recursos visuais externos. Não há framework, processo de build ou dependências npm.

## Créditos

Este projeto foi desenvolvido com apoio do [GitHub Copilot](https://github.com/features/copilot).

## Escopo

O sistema organiza oportunidades e seus detalhes. Não administra pessoas candidatas, currículos, etapas individuais de entrevista, aprovações, contratação ou publicação em portais. Também não oferece login, permissões, colaboração entre dispositivos ou sincronização em nuvem.

Para entender a persistência, os backups e os limites de privacidade antes de inserir informações internas, consulte os guias acima.
