//funções
function empresa(funcionarios) {
  return `O número de funcionários é: ${funcionarios}`
}

//dividindo os salários
function salario(salarioPorFuncionario) {
  if (salarioPorFuncionario >= 1000) {
    let total = funcionarios * salarioPorFuncionario
    return `
o salario é permitido!
Salário por funcionário: R$ ${salarioPorFuncionario}
Total gasto com funcionários: R$ ${total}
    `
  } else {
    return `O salário não é permitido. Deve ser acima de 1000.`
  }
}
 
//limite de funcionários que a empresa pode comportar
function limiteDeFuncionarios(funcionarios, limite) {
  if (funcionarios === limite) {
    return `
O número de funcionários está exatamente no limite esperado:
número de funcionários: (${funcionarios}), limite: ${limite}!
`
  }

  if (funcionarios > limite) {
    return `
O número de funcionários passou do limite comportado pela empresa!
Número de funcionários: (${funcionarios}), limite: ${limite}!
    `
  }

  if (funcionarios < limite) {
    return `
O número de funcionários está abaixo do limite esperado!
Número de funcionários: (${funcionarios}), limite: ${limite}!
    `
  }
}

//número de funcionários
let funcionarios = 15

//limite
let limite = 15 

//execuções finais
console.log(empresa(funcionarios))
console.log(salario(1900))
console.log(limiteDeFuncionarios(funcionarios, limite))  