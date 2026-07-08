PHP Puro.

Para rodar so chamar como php -S localhost:8000 ou outro ip + porta.

Os erros que foram encontrados seriam:

Chama de api com action errado de list foi mudado para report.

Index.php tinha como relatorio e não relatorios.

Colunas da tabela em JS estavam fora de ordem cabeçalho: email, nome e cidade e a linha renderizava em nome, email e cidade.


-------------------------

Estrutura que foi construido:
Deixei o HTML semantico, estruturando melhor table para chamada de JS.
Tratamento de erro no fetch + estrutura do JS (retirado tudo dentro de then)
CSS melhorado para ficar mais legivel a escrita.