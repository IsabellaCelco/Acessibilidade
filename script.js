document.addEventListener('DOMContentLoaded', function(){
    const botaoDeAcessibilidade = document.getElementById('Botao-Acessibilidade');
    const opcoesDeAcessibilidade = document.getElementById('Opcoes-Acessibilidade');

    botaoDeAcessibilidade.addEventListener('click', function(){
        botaoDeAcessibilidade.classList.toggle('Rotacao-Botao')
        opcoesDeAcessibilidade.classList.toggle('Apresenta-Lista')

        const botaoSelecionado = botaoDeAcessibilidade.getAttribute('arla-expanded') ==='true';
        botaoDeAcessibilidade.setAttribute('aria-expanded', !botaoSelecionado)
    })

    const aumentaFonteBotao = document.getElementByld('Aumentar-Fonte');
    const diminuiFonteBotao = document.getElementByld('Diminuir-Fonte');

    const alternaContraste = document.getElementById('Alterna-Contraste');

    let tamanhoAtualFonte = 1;

    aumentaFonteBotao.addEventListener('click', function(){
        tamanhoAtualFonte += 0.1;
        document.body.style.fontSize = `${tamanhoAtualFonte}rem`
    })

    diminuiFonteBotao.addEventListener('click', function(){
        tamanhoAtualFonte -= 0.1;
        document.body.style.fontSize = `${tamanhoAtualFonte}rem`
    })

    alternaContraste.addEventListener('click', function(){
        document.body.classList.toggle('alto-contraste')
    })
})

Scrollreveal().reavel('#inicio', {delay: 500});
Scrollreveal().reavel('#inicio', {delay: 500});
scrollreveal().reavel('#tropicália', {delay: 500});
scrollreveal().reavel('#galeria', {delay: 500});
scrollreveal().reavel('#contato', {delay: 500});