async function buscarPokemon() {
    const pokemon = document
        .getElementById("pokemonInput")
        .value
        .toLowerCase()
        .trim();

    const resultado =
        document.getElementById("resultado");

    if (!pokemon) {
        alert("Digite um Pokémon!");
        return;
    }

    resultado.innerHTML = "<p>Carregando...</p>";

    try {
        const resposta = await fetch(
            `https://pokeapi.co/api/v2/pokemon/${pokemon}`
        );

        if (!resposta.ok) {
            throw new Error("Pokémon não encontrado");
        }

        const dados = await resposta.json();

        const tipos = dados.types
            .map(tipo =>
                `<span class="tipo">${tipo.type.name}</span>`
            )
            .join("");

        const idFormatado = String(dados.id).padStart(3, "0");

        resultado.innerHTML = `
            <div class="card">
                <img
                    src="${dados.sprites.other["official-artwork"].front_default}"
                    alt="${dados.name}"
                >

                <h2>
                    #${idFormatado} ${dados.name}
                </h2>

                <div class="tipos">
                    ${tipos}
                </div>

                <div class="info">
                    <p><strong>Altura:</strong> ${(dados.height / 10).toFixed(1)} m</p>
                    <p><strong>Peso:</strong> ${(dados.weight / 10).toFixed(1)} kg</p>
                    <p><strong>HP:</strong> ${dados.stats[0].base_stat}</p>
                    <p><strong>Ataque:</strong> ${dados.stats[1].base_stat}</p>
                    <p><strong>Defesa:</strong> ${dados.stats[2].base_stat}</p>
                </div>
            </div>
        `;

    } catch (erro) {
        resultado.innerHTML = `
            <p style="color:red;margin-top:20px;">
                ❌ Pokémon não encontrado!
            </p>
        `;
        console.error("Erro:", erro);
    }
}