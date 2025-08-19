let nota = Number(prompt('Na classificação de 1 a 5, digite a nota para nosso atendimento:'))

switch (nota) {
    case 1:
    case 2:    
        console.log('Que pena! vamos trabalhar para melhorar.')
        break;
    case 3:
        console.log('Obrigado pelo feedback. Estamos sempre buscando evoluir')
        break;
    case 4:
    case 5:
        console.log('Que ótimo! ficamos felizes com a sua satisfação.') 
        break;

    default:
        console.log('Nota inválida')
        break;
}