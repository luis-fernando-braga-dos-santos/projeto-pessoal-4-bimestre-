// Função empresa
function empresa(funcionarios) {
  return `O número de funcionários é: ${funcionarios}`;
}

// Variável com quantidade de funcionários
let funcionarios = 10;

// Função salário
function salario(a) {
  if (a >= 1000) {
    return `O salário é permitido : o salario que sera gasto entre os funcionarios é:${funcionarios * a}`;
  } else {
    return `O salário não é permitido. Deve ser acima de 1000.`;
  }
}

// ----- CHAMANDO AS FUNÇÕES ----- //
console.log(empresa(funcionarios));  // Mostra a primeira mensagem
console.log(salario(1900));          // Mostra a segunda mensagem
 