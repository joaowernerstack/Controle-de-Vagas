# Histórico e decisões do projeto

Registro conciso da evolução do produto e das decisões que explicam o comportamento atual. Este documento registra marcos funcionais conhecidos; não substitui o histórico de commits do Git.

> **Versão documentada:** 2.0 · **Revisado em:** 13/12/2026

## Sumário

- [Histórico de versões](#histórico-de-versões)
- [Decisões de produto e tecnologia](#decisões-de-produto-e-tecnologia)
- [Como propor uma mudança](#como-propor-uma-mudança)

## Histórico de versões

| Versão | Evolução | Compatibilidade dos dados |
|---|---|---|
| Protótipo anterior | Aplicação para controle de vagas de estacionamento, com disponibilidade, ocupação e reserva. | Usava a chave local `controleVagas`. |
| 2.0 | Redirecionamento para gestão de oportunidades de emprego. Inclui cargo, empresa, descrição, salário, requisitos, benefícios, observações, modalidade, contratação, prazo e situação do processo seletivo. | Usa `controleVagasEmprego_v1`. A chave anterior não é sobrescrita nem convertida automaticamente. |
| 2.0 — documentação | Separação da documentação para usuário, regras de negócio, histórias de usuário, manutenção técnica e decisões de produto. | Sem alteração no modelo de armazenamento. |

O histórico acima registra a mudança de propósito do produto. Para examinar alterações de código linha a linha, use o histórico de commits do repositório.

## Decisões de produto e tecnologia

### DEC-001 — Aplicação estática, sem backend

**Decisão:** manter a interface e a lógica no navegador, sem API, banco de dados ou conta de usuário.  
**Motivo:** permitir uso simples e local sem instalação ou infraestrutura de servidor.  
**Consequência:** sem autenticação, colaboração remota, sincronização em nuvem ou persistência centralizada. Os dados ficam vinculados à origem e ao perfil do navegador.

### DEC-002 — Persistência em `localStorage`

**Decisão:** persistir a lista de oportunidades no `localStorage`.  
**Motivo:** guardar os registros localmente sem introduzir um backend.  
**Consequência:** os dados podem ser apagados pelo navegador, não são criptografados e precisam de backup externo regular.

### DEC-003 — Chave nova para o domínio de emprego

**Decisão:** usar `controleVagasEmprego_v1`, diferente de `controleVagas`.  
**Motivo:** evitar interpretar ou sobrescrever silenciosamente o formato antigo de estacionamento como vagas de emprego.  
**Consequência:** os dados anteriores continuam no navegador, mas não aparecem na nova aplicação e não são migrados automaticamente.

### DEC-004 — Salário como texto livre

**Decisão:** armazenar salário/faixa salarial como string, sem parse numérico.  
**Motivo:** permitir valores como “a combinar”, faixas, remuneração horária e diferentes convenções de escrita.  
**Consequência:** a aplicação não calcula médias salariais nem valida moeda ou periodicidade.

### DEC-005 — Três situações simples

**Decisão:** usar `aberta`, `pausada` e `encerrada`, permitindo a troca direta entre qualquer uma delas.  
**Motivo:** representar o acompanhamento básico da oportunidade sem impor um fluxo de recrutamento.  
**Consequência:** não existe histórico de mudanças nem bloqueio de transições.

### DEC-006 — Detalhes internos sem publicação

**Decisão:** oferecer observações internas no mesmo registro da vaga.  
**Motivo:** manter anotações úteis à equipe junto à oportunidade.  
**Consequência:** as notas são visíveis para quem acessar o mesmo perfil do navegador; não há separação por usuário ou controle de acesso.

### DEC-007 — Backup como mecanismo de transporte e recuperação

**Decisão:** exportar e importar uma lista JSON completa, com confirmação antes de substituir os registros.  
**Motivo:** dar à pessoa usuária um meio simples de criar cópias e transferir dados entre origens.  
**Consequência:** importação não mescla registros; um backup deve ser guardado antes de restaurar caso a lista atual precise ser recuperada.

## Como propor uma mudança

Antes de ampliar o escopo:

1. Descreva a necessidade como uma história de usuário em [Histórias de usuário](HISTORIAS_DE_USUARIO.md).
2. Especifique as regras e exceções em [Regras de negócio](REGRAS_DE_NEGOCIO.md).
3. Decida como a mudança afeta o modelo de dados, importação, persistência local e compatibilidade.
4. Atualize os critérios de aceite e o checklist técnico.
5. Se o formato persistido mudar de forma incompatível, planeje uma nova chave e documente a migração; não sobrescreva dados antigos silenciosamente.

Para implementação e validação, consulte o [Guia técnico](GUIA_TECNICO.md).
