const input = document.getElementById('search');
const botao = document.getElementById('enviar');
const interface = document.getElementById('card');

async function BuscarPokemon() {
    try {

        const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=151');
        const data = await response.json();

        let valorInput = input.value.toLowerCase();
        const listapokemon = data.results;


        if (isNaN(valorInput)) {
            const pokemonEncontrado = listapokemon.find(pokemon => pokemon.name === valorInput);

            if (pokemonEncontrado) {
           
                const resDetalhes = await fetch(pokemonEncontrado.url); 
                const dadosPokemon = await resDetalhes.json();

                
                const imageUrl = dadosPokemon.sprites.front_default;

                
                interface.innerHTML = ` 
                    <h2>${pokemonEncontrado.name.toUpperCase()}</h2>
                    <img src="${imageUrl}" alt="${pokemonEncontrado.name}" style="width: 150px;"> 
                `;

                console.log(`Encontrei: ${pokemonEncontrado.name}`);
            } else {
                alert('Pokémon não encontrado na lista!');
            }
        } else {
            alert('Proibido digitar Números! Digite o nome do Pokémon.');
        }

    } catch (error) {
        console.error('Erro crítico na aplicação:', error);
    }
}

botao.addEventListener('click', BuscarPokemon);