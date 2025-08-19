let opcao = Number(prompt('Digite o código \n 1-Hamburguinho \n 2-Calzone'))

//Switch...Case
switch (opcao) {
    case 1:
        console.log('Hamburguinho')
        break;
    case 2:
        console.log('Calzone')
        break;

    default:
        console.log('Código inválido')
        break;
}

//dias da semana
let dia = prompt('Digite o dia da semana')

switch (dia) {
    case 'segunda':
    case 'terça':
    case 'quara':
    case 'quinta':
    case 'sexta':
        console.log('Tem aula')
        break;

    case 'sabado':
    case 'domingo':
        console.log('Não tem aula')    
        break;
        
    default:
        console.log('Dia inválido')
        break;
}