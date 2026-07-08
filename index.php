<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta name="format-detection" content="telephone=no, email=no, address=no">
    <title>Relatório de Clientes</title>
    <link rel="stylesheet" href="assets/css/style.css">
</head>
<body>

<header>
    <h1>Relatório de Clientes</h1>
</header>

<main>
    <div class="controles">
        <input type="text" id="busca" placeholder="Buscar nome,email ou cidade..">
        <button id="btn-download">Baixar CSV</button>
    </div>
    <p id="resumo" class="resumo"></p>

    <table id="tabela-clientes">
        <thead>
            <tr>
                <th data-coluna="nome">Nome</th>
                <th data-coluna="email">E-mail</th>
                <th data-coluna="cidade">Cidade</th>
                <th data-coluna="telefone">Telefone</th>
            </tr>
        </thead>
        <tbody>
            <!--aqui a gente chama via JS-->
        </tbody>
    </table>
</main>



<script src="assets/js/app.js"></script>
</body>
</html>
