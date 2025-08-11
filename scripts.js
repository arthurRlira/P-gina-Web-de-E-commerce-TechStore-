let textoPesquisa = ""
let catAtual = "todos"
let produtos = [
    {
        id: 1,
        nome: "iPhone 15 Pro",
        categoria: "smartphones",
        preco: 'R$ 7999,90',
        precoOriginal: 8999,
        desconto: 11,
        imagem: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400",
        descricao: "Smartphone Apple com câmera avançada"
    },
    {
        id: 2,
        nome: "MacBook Air M2",
        categoria: "laptops",
        preco: 'R$ 8999,90',
        precoOriginal: 10999,
        desconto: 18,
        imagem: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400",
        descricao: "Notebook Apple ultrafino e potente"
    },
    {
        id: 3,
        nome: "AirPods Pro",
        categoria: "headphones",
        preco: 'R$ 1899,90',
        precoOriginal: 2299,
        desconto: 17,
        imagem: "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=400",
        descricao: "Fones sem fio com cancelamento de ruído"
    },
    {
        id: 4,
        nome: "Samsung Galaxy S24",
        categoria: "smartphones",
        preco: 'R$ 5499,90',
        precoOriginal: 6299,
        desconto: 13,
        imagem: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400",
        descricao: "Smartphone Samsung com tela AMOLED"
    },
    {
        id: 5,
        nome: "Apple Watch Series 9",
        categoria: "smartwatch",
        preco: 'R$ 3299,90',
        precoOriginal: 3799,
        desconto: 13,
        imagem: "https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?w=400",
        descricao: "Relógio inteligente com monitoramento"
    },
    {
        id: 6,
        nome: "Teclado Mecânico",
        categoria: "accessories",
        preco: 'R$ 499,90',
        precoOriginal: null,
        desconto: null,
        imagem: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400",
        descricao: "Teclado mecânico RGB para gamers"
    },
    {
        id: 7,
        nome: "Sony WH-1000XM5",
        categoria: "headphones",
        preco: 'R$ 2499,90',
        precoOriginal: 2999,
        desconto: 17,
        imagem: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400",
        descricao: "Fone com cancelamento de ruído"
    },
    {
        id: 8,
        nome: "Dell XPS 13",
        categoria: "laptops",
        preco: 'R$ 7999,90',
        precoOriginal: null,
        desconto: null,
        imagem: "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=400",
        descricao: "Notebook Windows premium"
    }
];

let Produtos2 = document.querySelector(".caixa-produtos")
let input = document.querySelector(".input-busca")
let botoes = document.querySelectorAll(".botao-cat")

function mostrarProdutos() {
    let htmlProdutos = ""
    
    let produtosFiltrados = produtos.filter(prd => {

        let passouCat = (catAtual === "todos" || prd.categoria === catAtual)

        let passouPesquisa = prd.nome.toLowerCase().includes(textoPesquisa.toLowerCase())

        return passouPesquisa && passouCat
    })

    produtosFiltrados.forEach(x => {
       htmlProdutos  = htmlProdutos + `
          <div class="produto-card">
                <img class="produto-img" src="${x.imagem}" alt="${x.nome}">
                <div class="produto-info">
                    <h3 class="pnome">${x.nome}</h3>
                    <p class="pdescricao">${x.descricao}</p>
                    <p class="ppreco">${x.preco}</p>
                    <button class="pbotao">Ver Detalhes</button>
                </div>
            </div>

        `
    })

    Produtos2.innerHTML = htmlProdutos

}

function pesquisar() {
    textoPesquisa = input.value
    mostrarProdutos()
}

function trocarCat(categoria){
    catAtual = categoria

    botoes.forEach(x => {
        x.classList.remove('active')

        if(x.getAttribute("data-categoria") === categoria){
            x.classList.add('active')
        }
    })


    mostrarProdutos()
}

window.addEventListener('DOMContentLoaded', function() {
    mostrarProdutos()
    input.addEventListener ('input', pesquisar)
    
    botoes.forEach(x => {
        x.addEventListener('click', () => {
            let cat = x.getAttribute("data-categoria")
            trocarCat(cat)
        })
    })
})
