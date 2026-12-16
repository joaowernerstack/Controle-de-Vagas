# Guia do usuário

Este guia explica como registrar e acompanhar oportunidades no Controle de Vagas. O sistema é uma ferramenta local de organização: não publica anúncios nem recebe candidaturas.

> **Versão do produto:** 2.0 · **Público:** recrutamento e operação · **Revisado em:** 13/12/2026

## Sumário

1. [Abrir a aplicação](#1-abrir-a-aplicação)
2. [Cadastrar uma vaga](#2-cadastrar-uma-vaga)
3. [Consultar e atualizar oportunidades](#3-consultar-e-atualizar-oportunidades)
4. [Situações](#4-situações)
5. [Pesquisar e filtrar](#5-pesquisar-e-filtrar)
6. [Backup: exportar e importar](#6-backup-exportar-e-importar)
7. [Onde os dados ficam](#7-onde-os-dados-ficam)
8. [Problemas comuns](#8-problemas-comuns)
9. [Limites do produto](#9-limites-do-produto)

## 1. Abrir a aplicação

Abra `index.html`, que fica na raiz do projeto, em um navegador atualizado. Também é possível dar dois cliques nele no Explorador de Arquivos. Não é necessário criar conta ou instalar dependências.

Na primeira abertura, aparecem quatro vagas de demonstração para ilustrar o painel. Edite ou exclua esses exemplos antes de usar os seus próprios registros. Depois de salvar a primeira alteração, os dados passam a ser mantidos no navegador.

Use o botão **Tema escuro** no cabeçalho para alternar a aparência. A escolha fica salva neste navegador; na primeira visita, o sistema acompanha a preferência de aparência do dispositivo.

## 2. Cadastrar uma vaga

1. Clique em **Nova vaga** no painel ou em **Adicionar vaga** na lista.
2. Preencha os campos desejados.
3. Clique em **Cadastrar vaga**.

Cargo, empresa e descrição são obrigatórios. Os demais campos são opcionais. O navegador valida os campos obrigatórios e impede que o formulário ultrapasse os limites de caracteres indicados abaixo.

### Campos do cadastro

| Campo | Como preencher |
|---|---|
| Cargo / título da vaga | Nome claro da função, por exemplo, “Analista Financeiro Pleno”. Obrigatório; até 120 caracteres. |
| Empresa | Nome da empresa contratante. Obrigatório; até 120 caracteres. |
| Área | Departamento ou especialidade, por exemplo, “Tecnologia”. Até 80 caracteres. |
| Localização | Cidade, estado ou região. Para trabalho remoto, pode ser informado “Remoto”. Até 120 caracteres. |
| Tipo de contratação | CLT, PJ, estágio, jovem aprendiz, temporário, freelancer ou outro/não informado. |
| Modalidade de trabalho | Presencial, híbrido ou remoto. |
| Salário / faixa salarial | Texto livre, por exemplo, `R$ 4.000 a R$ 5.500`, `R$ 35 por hora` ou `A combinar`. Até 100 caracteres. |
| Prazo para candidatura | Data limite opcional; use o seletor de data. |
| Situação da vaga | Aberta, em pausa ou encerrada. |
| Descrição da vaga | Contexto da oportunidade, objetivo do cargo e informações importantes para apresentar a função. Obrigatória; até 3.000 caracteres. |
| Principais responsabilidades | Atividades esperadas no dia a dia. Até 2.000 caracteres. |
| Requisitos e qualificações | Experiência, conhecimentos, formação ou habilidades desejadas. Até 2.000 caracteres. |
| Benefícios | Benefícios e condições oferecidas. Até 1.000 caracteres. |
| Observações internas | Anotações para a equipe de recrutamento. Até 2.000 caracteres. |

O texto de **Observações internas** não é publicado em nenhum anúncio, pois esta aplicação não tem integração de publicação. Ainda assim, ele fica visível para qualquer pessoa com acesso ao mesmo navegador e perfil local; não o use para guardar senhas, dados pessoais sensíveis ou informações que não devam ser acessadas por essa pessoa.

## 3. Consultar e atualizar oportunidades

Cada cartão mostra cargo, empresa, área, tipo de contratação, modalidade, localização, salário e um trecho da descrição. Clique em **Ver descrição completa e observações** para consultar a descrição completa, responsabilidades, requisitos, benefícios, observações e prazo.

- **Editar:** abre o cadastro com os dados atuais. Faça as alterações e clique em **Salvar alterações**.
- **Situação:** use a lista no próprio cartão para escolher aberta, em pausa ou encerrada.
- **Excluir:** remove a oportunidade após uma confirmação. A exclusão não pode ser desfeita, exceto pela restauração de um backup que contenha o registro.

As alterações são salvas automaticamente no navegador. A mensagem junto aos botões de backup indica quando uma gravação ocorreu; se houver falha de armazenamento, a aplicação apresenta um aviso.

## 4. Situações

- **Aberta:** o processo está recebendo candidaturas.
- **Em pausa:** o processo está temporariamente suspenso.
- **Encerrada:** o processo foi concluído ou cancelado.

O painel mostra a contagem de cada situação. O percentual circular é calculado como `vagas abertas ÷ total de vagas`; vagas pausadas e encerradas permanecem no total.

## 5. Pesquisar e filtrar

Digite uma palavra na pesquisa para procurar em cargo, empresa, área, localização, salário, descrição, responsabilidades, requisitos, benefícios e observações.

Os filtros de situação e modalidade podem ser usados ao mesmo tempo; uma oportunidade precisa corresponder a todos os filtros selecionados. Para voltar a ver todas, selecione **Todas as situações** e **Todas as modalidades** e limpe a pesquisa. A busca ignora diferenças entre maiúsculas e minúsculas, mas não normaliza acentos.

Se nenhum cartão aparecer, confira se a combinação de pesquisa e filtros não está ocultando os resultados.

## 6. Backup: exportar e importar

### Exportar

Clique em **Exportar backup**. O navegador baixa um arquivo JSON chamado `controle-de-vagas-AAAA-MM-DD.json`, em que a data é a data UTC no momento da exportação. Guarde uma cópia em um local seguro fora do navegador.

### Importar

1. Clique em **Importar backup** e selecione um arquivo JSON válido.
2. Confira a confirmação: a importação **substitui toda a lista atual**, não acrescenta vagas.
3. Confirme para restaurar o conteúdo.

Um arquivo malformado, com IDs duplicados, cargo/empresa vazios ou situação inválida é rejeitado. Uma lista vazia (`[]`) é válida e, após confirmação, remove todos os registros atuais. Antes de importar, exporte a lista existente se quiser poder recuperá-la.

## 7. Onde os dados ficam

Os dados ficam no `localStorage` do navegador, no perfil e dispositivo usados para abrir a aplicação. Eles:

- não são enviados a um servidor;
- não são sincronizados entre dispositivos ou navegadores;
- podem ser apagados ao limpar os dados do site/navegador ou ao usar uma janela privada;
- são atualizados entre abas abertas no mesmo navegador e origem.

Esta versão usa a chave `controleVagasEmprego_v1`. A antiga chave `controleVagas`, usada pela versão de estacionamento, não é sobrescrita nem convertida automaticamente.

Como os dados não são criptografados nem protegidos por usuário e senha, qualquer pessoa que utilize o mesmo perfil do navegador pode ver as vagas e as observações internas. Não use o sistema para armazenar senhas ou informações pessoais sensíveis.

## 8. Problemas comuns

### Meus registros não aparecem

Confira se está usando o mesmo navegador, perfil e modo de navegação em que cadastrou as vagas. Verifique também os filtros e o texto de pesquisa. Dados de `localStorage` não acompanham o usuário para outro dispositivo.

### A aplicação mostra exemplos em vez dos meus dados

Pode estar aberta em outro perfil/navegador ou os dados locais podem ter sido apagados. Se tiver um backup JSON, use **Importar backup**. Não confirme a importação sem antes guardar uma cópia da lista atual, se houver registros importantes.

Se o navegador avisar que os dados locais estão inválidos, a aplicação inicia com exemplos. Restaure um backup conhecido antes de continuar a editar: uma gravação posterior pode substituir os dados inválidos locais.

### Não consigo salvar

Verifique se o navegador permite armazenamento local e se não está em modo privado com armazenamento restrito. Exporte um backup após recuperar o acesso aos dados.

### Fonte ou ícones não carregam

Google Fonts e Font Awesome são obtidos pela internet. Sem conexão, as funções principais continuam disponíveis, mas a fonte ou alguns ícones podem ser substituídos.

## 9. Limites do produto

O Controle de Vagas cadastra oportunidades e seus detalhes. Não acompanha candidatos, currículos, entrevistas, aprovações, contratação, publicação em portais ou histórico de alterações. Ele não oferece login, permissões nem colaboração remota.
