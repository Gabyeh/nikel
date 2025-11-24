let transacoes = [];

function atualizarTela() {
    const lista = document.getElementById("listaTransacoes");
    const saldoTotal = document.getElementById("saldoTotal");

    lista.innerHTML = "";
    let saldo = 0;

    transacoes.forEach((t) => {
        const div = document.createElement("div");
        div.classList.add("transacao", t.tipo);

        div.innerHTML = `
            <span>${t.descricao}</span>
            <span>${t.tipo === "entrada" ? "+" : "-"} R$ ${t.valor.toFixed(2)}</span>
        `;

        lista.appendChild(div);

        if (t.tipo === "entrada") saldo += t.valor;
        else saldo -= t.valor;
    });

    saldoTotal.textContent = `R$ ${saldo.toFixed(2)}`;
}

function adicionarTransacao() {
    const descricao = document.getElementById("descricao").value.trim();
    const valor = Number(document.getElementById("valor").value);
    const tipo = document.getElementById("tipo").value;

    if (!descricao || !valor) {
        alert("Preencha a descrição e o valor!");
        return;
    }

    transacoes.push({
        descricao,
        valor,
        tipo
    });

    atualizarTela();

    document.getElementById("descricao").value = "";
    document.getElementById("valor").value = "";
}
