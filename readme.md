# Desafio Técnico - Relatório de Clientes

## Como rodar

PHP puro, sem framework e sem dependências. Só precisa ter o PHP instalado.

Na raiz do projeto:

```
php -S localhost:8000
```

Depois é só abrir `http://localhost:8000` no navegador.

## Erros que encontrei

O código veio com alguns bugs propositais. Foram esses:

1. **Action errado na chamada da API** - o front chamava `api/clientes.php?action=list`, mas o endpoint só respondia pra `action=report`. Corrigi pra `report`.

2. **ID errado no `index.php`** - a div era `id="relatorio"`, mas o JS buscava `relatorios` (no plural). Sem bater os dois, a tabela nunca aparecia na tela.

3. **Colunas fora de ordem** - o cabeçalho da tabela tava como Email, Nome, Cidade, mas o JS montava a linha na ordem Nome, Email, Cidade. Os dados apareciam trocados.

## O que eu construí em cima

Além de corrigir os bugs, resolvi ir um pouco além do mínimo pedido:

- **Busca** - filtra por nome, email ou cidade em tempo real, enquanto digita.
- **Ordenação por coluna** - clica no cabeçalho e ordena, clica de novo e inverte (crescente/decrescente).
- **Download em CSV** - baixa o relatório considerando o filtro/ordenação que tiver aplicado no momento.

## Decisões de estrutura

- HTML mais semântico, com `thead`/`tbody` separados e um `header`/`main` organizando a página.
- Fetch com tratamento de erro - se a API falhar, mostra uma mensagem na tela em vez de deixar tudo em branco.
- Separei a lógica em funções (buscar dados, renderizar tabela, filtrar, ordenar, gerar CSV) em vez de fazer tudo dentro do `.then()` do fetch.
- CSS revisado pra ficar mais legível: espaçamento, hover nas linhas, larguras de coluna fixas pra não ficar desalinhado.