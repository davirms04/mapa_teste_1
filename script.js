const map = L.map('map').setView([-22.9068, -43.1729], 12);

L.tileLayer(
'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
{
    attribution: '&copy; OpenStreetMap'
}
).addTo(map);

let rotaAtual;

async function calcularRota(){

    const origemTexto =
        document.getElementById("origem").value;

    const destinoTexto =
        document.getElementById("destino").value;

    const origem = origemTexto.split(",");
    const destino = destinoTexto.split(",");

    const latOrigem = origem[0];
    const lonOrigem = origem[1];

    const latDestino = destino[0];
    const lonDestino = destino[1];

    const url =
`https://router.project-osrm.org/route/v1/driving/${lonOrigem},${latOrigem};${lonDestino},${latDestino}?overview=full&geometries=geojson`;

    const resposta = await fetch(url);

    const dados = await resposta.json();

    const rota = dados.routes[0];

    const distancia =
        (rota.distance / 1000).toFixed(2);

    const tempo =
        (rota.duration / 60).toFixed(0);

    document.getElementById("info").innerHTML =
        `Distância: ${distancia} km | Tempo: ${tempo} min`;

    if(rotaAtual){
        map.removeLayer(rotaAtual);
    }

    rotaAtual = L.geoJSON(
        {
            type:"Feature",
            geometry:rota.geometry
        }
    ).addTo(map);

    map.fitBounds(rotaAtual.getBounds());
}

navigator.geolocation.getCurrentPosition(pos => {

    const lat = pos.coords.latitude;
    const lon = pos.coords.longitude;

    L.marker([lat, lon])
        .addTo(map)
        .bindPopup("Sua localização")
        .openPopup();

    map.setView([lat, lon], 13);

});

function adicionarParada(){

    const container =
        document.getElementById("listaEnderecos");

    const div = document.createElement("div");

    div.classList.add("endereco");

    div.innerHTML = `
        <input type="text" placeholder="Parada">
        <button class="remover"
        onclick="removerParada(this)">
            X
        </button>
    `;

    container.appendChild(div);
}

function removerParada(botao){
    botao.parentElement.remove();
}