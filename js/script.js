function adicionar() {
    const inputEvento = document.getElementById("evento");
    const inputNum = document.getElementById("num");
    const inputValo = document.getElementById("valo");
    const tabela = document.getElementById("tabela");

    // Valida se os campos não estão vazios
    if (inputEvento.value.trim() === "" || inputNum.value.trim() === "" || inputValo.value.trim() === "") {
        alert("Por favor, preencha todos os campos com valores válidos!");
        return;
    }

    const tr = document.createElement("tr");

    // Coluna do Evento
    const tdEvento = document.createElement("td");
    tdEvento.innerText = inputEvento.value;

    // Coluna da Quantidade
    const tdNum = document.createElement("td");
    tdNum.innerText = inputNum.value;
    tdNum.dataset.valor = inputNum.value; // Guardamos o número puro para facilitar o cálculo

    // Coluna do Valor
    const tdValo = document.createElement("td");
    tdValo.innerText = `R$ ${parseFloat(inputValo.value).toFixed(2)}`;
    tdValo.dataset.valor = inputValo.value; // Guardamos o número puro para facilitar o cálculo

    // Coluna de Ação (Botão Remover)
    const tdAcao = document.createElement("td");
    const btn = document.createElement("button");
    btn.innerText = "Remover";
    btn.className = "btn-remover";

    // CORRIGIDO: Era btn.adicionar(), o certo é btn.onclick
    btn.onclick = function () {
        tr.remove(); // Remove a linha da tela
        atualizarTotal(); // Recalcula o total sem esse item
    };
    tdAcao.appendChild(btn);

    // Junta tudo na linha
    tr.appendChild(tdEvento);
    tr.appendChild(tdNum);
    tr.appendChild(tdValo);
    tr.appendChild(tdAcao);

    // CORRIGIDO: Faltava essa linha para a viagem aparecer na tabela!
    tabela.appendChild(tr);

    // Limpa os campos
    inputEvento.value = "";
    inputNum.value = "";
    inputValo.value = "";
    inputEvento.focus();

    // Chama a função para calcular o total com o novo item
    atualizarTotal();
}

// FUNÇÃO PARA CALCULAR O TOTAL
function atualizarTotal() {
    const tabela = document.getElementById("tabela");
    const linhas = tabela.getElementsByTagName("tr");
    let total = 0;

    // Passa por todas as linhas multiplicando (Quantidade * Valor)
    for (let i = 0; i < linhas.length; i++) {
        const colunas = linhas[i].getElementsByTagName("td");
        const quantidade = parseFloat(colunas[1].dataset.valor);
        const valor = parseFloat(colunas[2].dataset.valor);

        total += (quantidade * valor);
    }

    // Atualiza o HTML do rodapé
    const trTotais = document.getElementById("totais");
    trTotais.innerHTML = `
        <th >Total da Viagem:</th>
        <th>R$ ${total.toFixed(2)}</th>
        <th></th>
    `;
}