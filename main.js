document.addEventListener('DOMContentLoaded', function () {

    const form = document.getElementById('formContato');
    const lista = document.getElementById('listaContatos');
    const telefoneInput = document.getElementById('telefone');

    // ===============================
    // MÁSCARA DE TELEFONE
    // ===============================
    telefoneInput.addEventListener('input', function () {
        let numeros = telefoneInput.value.replace(/\D/g, '');

        // Limite total de dígitos (código país + número)
        if (numeros.length > 15) {
            numeros = numeros.slice(0, 15);
        }

        let valorFormatado = numeros;

        // Brasil com +55
        if (numeros.startsWith('55') && numeros.length >= 12) {
            const ddd = numeros.slice(2, 4);
            const resto = numeros.slice(4);

            if (resto.length >= 9) {
                valorFormatado = `+55 (${ddd}) ${resto.slice(0, 5)}-${resto.slice(5, 9)}`;
            } else if (resto.length >= 8) {
                valorFormatado = `+55 (${ddd}) ${resto.slice(0, 4)}-${resto.slice(4)}`;
            } else {
                valorFormatado = `+55 (${ddd}) ${resto}`;
            }

        // Número nacional (sem +55)
        } else if (numeros.length >= 10 && numeros.length <= 11) {
            const ddd = numeros.slice(0, 2);
            const resto = numeros.slice(2);

            if (resto.length === 9) {
                valorFormatado = `(${ddd}) ${resto.slice(0, 5)}-${resto.slice(5)}`;
            } else {
                valorFormatado = `(${ddd}) ${resto.slice(0, 4)}-${resto.slice(4)}`;
            }

        // Outros países
        } else if (numeros.length > 11) {
            valorFormatado = `+${numeros}`;
        }

        telefoneInput.value = valorFormatado;
    });

    // ===============================
    // SUBMIT DO FORMULÁRIO
    // ===============================
    form.addEventListener('submit', function (event) {
        event.preventDefault();

        const nome = document.getElementById('nome').value.trim();
        const telefoneFormatado = telefoneInput.value;

        // TELEFONE LIMPO (sem máscara)
        const telefoneLimpo = telefoneFormatado.replace(/\D/g, '');

        if (nome === '') {
            alert('Digite um nome válido.');
            return;
        }

        // Validação flexível (Brasil e outros países)
        if (telefoneLimpo.length < 10 || telefoneLimpo.length > 15) {
            alert('Digite um telefone válido.');
            return;
        }

        const linha = document.createElement('tr');
        linha.innerHTML = `
            <td>${nome}</td>
            <td>${telefoneFormatado}</td>
        `;

        lista.appendChild(linha);
        form.reset();
    });

});
