//pegando botao com input
let campo = document.getElementById('pass')
let botao = document.getElementById('ver')

//pegando resposta
let res = document.getElementById('res')

//ouvindo o clique 
botao.addEventListener('click', modoclick)

//execultando a funcao do botao
function modoclick(){
    let senha = campo.value

    if(senha.length < 4){
        res.innerHTML = 'MUITO FRACA'
        res.style.color = '#ec0a0a'
    
    
    }else if(senha.length < 8){
        res.innerHTML = 'FRACA'
        res.style.color = '#ec730a'
    }else{
        res.innerHTML = 'FORTE'
        res.style.color = '#40da08'
    }
}