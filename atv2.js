let cod = Number(prompt('Digite seu código de acesso:'))

switch (cod) {
    case 1111:
        console.log('Acesso total permitido')
        break;
    case 2222:
        console.log('Acesso limitado a relatórios')
        break;
    case 3333:
        console.log('Acesso de convidado, apenas visualizações')
        break;

    default:
        console.log('Código incorreto. Acesso negado')
        break;
}