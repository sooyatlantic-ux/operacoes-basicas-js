// Criando a função que recebe dois números como parâmetros
function operacoesBasicas(num1, num2) {
    // Usando Template Strings (com a crase ` `) para imprimir os resultados
    console.log(`${num1} + ${num2} = ${num1 + num2}`);
    console.log(`${num1} - ${num2} = ${num1 - num2}`);
    console.log(`${num1} x ${num2} = ${num1 * num2}`);
    console.log(`${num1} / ${num2} = ${num1 / num2}`);
}

// Executando a função com os números do exemplo (4 e 5)
operacoesBasicas(4, 5);