let estacao = prompt('Digite uma estação do ano \n1 verão \n2 outono \n3 inverno \n4 primavera')

switch (estacao) {
    case 'verão':
        console.log('Calor do dianho')
        break;
    case 'outono':
        console.log('O dia ta passando rápido')
        break;
    case 'inverno':
        console.log('Que frio, época de uma pizza quentinha')
        break;
    case 'primavera':
        console.log('O tempo está úmido, se cuide')
        break;

    default:
        console.log('Estação indefinida')
        break;
}