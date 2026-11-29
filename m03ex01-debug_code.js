function performOperation() {
    const num1 = parseInt(document.getElementById('input1').value);
    const num2 = parseInt(document.getElementById('input2').value);

    if (!isNaN(num1) && !isNaN(num2) ) {
        const {add, sub, mult, divis} = operations(num1, num2); // Passa dois valores, retorna um objeto com multiplos valores
        displayResult(add, sub, mult, divis)
    } else {
        displayResult('Please enter valid numers.');
    }
}

function operations(a, b){
    debugger; // It will stop when the Inspection Window is opened
    const add = a + b;
    const sub = a - b;
    const mult = a * b;
    const divis = a / b;

    return {add, sub, mult, divis}; // Retornando um objeto, util para retornar multiplos valores
}

function displayResult(a, s, m, d) {
    document.getElementById('result').innerHTML = `<h3>--- Results ---</h3>
    <p>Addition: ${a}</p>
    <p>Subtraction: ${s}</p>
    <p>Multiplication: ${m}</p>
    <p>Division: ${d.toFixed(5)}</p>`;
}