document.addEventListener('DOMContentLoaded', () => {

    let clientes = [];
    let ordenacao = { coluna: null, asc: true };

    const tbody = document.querySelector('#tabela-clientes tbody');
    const inputBusca = document.getElementById('busca');
    const btnDownload = document.getElementById('btn-download');
    const resumo = document.getElementById('resumo');

    // Busca os dados na API
    fetch('api/clientes.php?action=report')
        .then(response => response.json())
        .then(dados => {
            clientes = dados;
            render(clientes);
        })
        .catch(() => {
            tbody.innerHTML = '<tr><td colspan="4">Erro ao carregar os dados.</td></tr>';
        });

    // Desenha a tabela na tela com a lista passada
    function render(lista) {
        tbody.innerHTML = '';

        lista.forEach(cliente => {
            tbody.innerHTML += `
                <tr>
                    <td>${cliente.nome}</td>
                    <td>${cliente.email}</td>
                    <td>${cliente.cidade}</td>
                    <td>${cliente.telefone}</td>
                </tr>
            `;
        });

        resumo.textContent = `${lista.length} cliente(s) encontrado(s)`;
    }

    // Filtra sempre a partir da lista original, conforme o texto digitado
    function filtrar() {
        const termo = inputBusca.value.toLowerCase();

        const filtrados = clientes.filter(c =>
            c.nome.toLowerCase().includes(termo) ||
            c.email.toLowerCase().includes(termo) ||
            c.cidade.toLowerCase().includes(termo)
        );

        render(filtrados);
    }

    // Ordena a lista atualmente exibida por uma coluna
    function ordenarPor(coluna) {
        ordenacao.asc = (ordenacao.coluna === coluna) ? !ordenacao.asc : true;
        ordenacao.coluna = coluna;

        // Atualiza as classes visuais de ordenação nos cabeçalhos
        document.querySelectorAll('th[data-coluna]').forEach(th => {
            th.classList.remove('ordenado-asc', 'ordenado-desc');
            if (th.dataset.coluna === coluna) {
                th.classList.add(ordenacao.asc ? 'ordenado-asc' : 'ordenado-desc');
            }
        });

        const linhasAtuais = [...tbody.querySelectorAll('tr')].map(tr => ({
            nome: tr.children[0].textContent,
            email: tr.children[1].textContent,
            cidade: tr.children[2].textContent,
            telefone: tr.children[3].textContent
        }));

        linhasAtuais.sort((a, b) => {
            if (a[coluna] < b[coluna]) return ordenacao.asc ? -1 : 1;
            if (a[coluna] > b[coluna]) return ordenacao.asc ? 1 : -1;
            return 0;
        });

        render(linhasAtuais);
    }

    // Gera e baixa um CSV com as linhas atualmente exibidas na tabela
    function baixarCSV() {
        let csv = 'Nome;Email;Cidade;Telefone\r\n';

        tbody.querySelectorAll('tr').forEach(tr => {
            const colunas = [...tr.children].map(td => td.textContent);
            csv += colunas.join(';') + '\r\n';
        });

        const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = 'relatorio-clientes.csv';
        link.click();
    }

    inputBusca.addEventListener('input', filtrar);
    btnDownload.addEventListener('click', baixarCSV);

    document.querySelectorAll('th[data-coluna]').forEach(th => {
        th.addEventListener('click', () => ordenarPor(th.dataset.coluna));
    });
});