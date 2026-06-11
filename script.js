// Variáveis para contar
let contadorTotal = 0;
let contadorFav = 0;
let contadorTroca = 0;

// 1. CAPTURAR DADOS
function adicionarItem() {
    let nome = document.getElementById('nome').value;
    let img = document.getElementById('imagem').value;
    let raridade = document.getElementById('raridade').value;
    let repetida = document.getElementById('repetida').checked;

    // 2. CRIAR O CARD DO ZERO
    let novoCard = document.createElement('div');
    novoCard.className = "card";

    novoCard.innerHTML = `
        <img src="${img}">
        <h3>${nome}</h3>
        <p>Raridade: ${raridade}</p>

        <button onclick="apagarCard(this)">🗑️ Excluir</button>
        <button onclick="favoritarCard(this)">⭐ Favoritar</button>
        <button onclick="trocarCard(this)">🔄 Troca</button>
    `;

    if(repetida) {
        let aviso = document.createElement('p');
        aviso.innerText = "REPETIDA";
       aviso.className = "repetida";
        novoCard.appendChild(aviso);
    }

    document.getElementById('areaCards').appendChild(novoCard);

    contadorTotal++;
    atualizarPlacar();

    // Limpar campos
    document.getElementById('nome').value = "";
    document.getElementById('imagem').value = "";
    document.getElementById('repetida').checked = false;
}

// 3. APAGAR
function apagarCard(botao) {
    botao.parentElement.remove();
    contadorTotal--;
    atualizarPlacar();
}

// 4. FAVORITAR (MUDAR CLASSE)
function favoritarCard(botao) {
    let card = botao.parentElement;
    card.classList.toggle('favorito');

    if(card.classList.contains('favorito')){
        contadorFav++;
    } else {
        contadorFav--;
    }
    atualizarPlacar();
}

// 4. TROCA
function trocarCard(botao) {
    let card = botao.parentElement;
    card.classList.toggle('troca');

    if(card.classList.contains('troca')){
        contadorTroca++;
    } else {
        contadorTroca--;
    }
    atualizarPlacar();
}

// 5. ATUALIZAR PLACAR
function atualizarPlacar() {
    document.getElementById('total').innerText = contadorTotal;
    document.getElementById('fav').innerText = contadorFav;
    document.getElementById('troca').innerText = contadorTroca;
}