const cartas = document.querySelectorAll('.carta')
let primeiraCarta, segundaCarta
let jaVirouUmaCarta = false
let trancarTabuleiro = false
let contadorDeAcertos = 0

function virarCarta(){

    if(trancarTabuleiro) return //ignora o click se o tabuleiro estiver travado
    if(this === primeiraCarta) return //ignora o click se clicar na mesma carta
    
    // O 'this' aqui representa a carta específica que recebeu o clique
    // classList.add adiciona a classe que você configurou no CSS
    this.classList.add('virada')

    if(jaVirouUmaCarta === false){
        // primeiro click: salva qual foi a carta e avisa que a próxima será a segunda
        jaVirouUmaCarta = true
        primeiraCarta = this
    }else{
        // segundo click: reseta a variável de controle e salva a segunda carta
        trancarTabuleiro = true
        segundaCarta = this
        // compara as duas cartas selecionadas
        verificarPar()
    }
}


// checa se os nomes são iguais
function verificarPar(){
    if(primeiraCarta.dataset.nome === segundaCarta.dataset.nome){
        // se forem iguais, as variáveis são limpas para o próximo par e as cartas continuam viradas
        contadorDeAcertos++
        if(contadorDeAcertos === 6){
            alert('Fim de jogo')
        }
        desabilitarCartas()
    }else{
        // se forem diferentes, voltam a virar
        console.log("Errou!Virando de volta...")
        desvirarCartas()
    }
}

cartas.forEach(carta => {
    // 3. Percorremos a lista de cartas e adicionamos o evento de clique em cada uma
    carta.addEventListener('click', virarCarta)
})


//se o par for igual, remove a capacidade de clicar nele novamente
function desabilitarCartas(){
    primeiraCarta.removeEventListener('click', virarCarta)
    segundaCarta.removeEventListener('click', virarCarta)

    resetarTabuleiro();
}

//se o par for diferente, espera um tempo e remove a classe 'virada'
function desvirarCartas(){
    //usa o BOM (setTimeout) para ver a segunda carta antes de virar
    setTimeout(() => {
        primeiraCarta.classList.remove('virada')
        segundaCarta.classList.remove('virada')

        resetarTabuleiro()
    }, 1000);
}

//limpa as variáveis para a próxima rodada de cliques
function resetarTabuleiro(){
    [primeiraCarta, segundaCarta] = [null, null]
    jaVirouUmaCarta = false
    trancarTabuleiro = false
}

//gera uma ordem aleatória para cada carta
(function embaralhar(){
    cartas.forEach(carta => {
        //gera um numero inteiro aleatório entre 0 e 11
        let posicaoAleatoria = Math.floor(Math.random()*12)
        //aplica esse numero na propriedade CSS 'order' da carta
        carta.style.order = posicaoAleatoria
    })
})()