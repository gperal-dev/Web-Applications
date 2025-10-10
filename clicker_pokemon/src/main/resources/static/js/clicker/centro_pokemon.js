
  const pokemonGrid = document.getElementById("pokemonGrid");


    // Función para obtener Pokémon desde la API
    /*async function fetchPokemon() {
      const pokemonNames = ["pikachu", "charmander", "bulbasaur", "squirtle"];
      for (let name of pokemonNames) {
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
        const data = await response.json();
        const pokemonImage = data.sprites.front_default;
        const pokemonName = data.name;
        createPokemonCard(pokemonImage, pokemonName);
      }
    }*/
  
    // Identificadores para Pokémon ya añadidos al menú
const idPokemonsCentralPokemon = new Set();

function createPokemonCard(id, imageUrl, name) {
    // Verifica si el Pokémon ya está añadido al menú central
    if (!idPokemonsCentralPokemon.has(id)) {
        // Agregar el ID al conjunto de identificadores
        idPokemonsCentralPokemon.add(id);

        // Crear la carta de Pokémon
        const card = document.createElement("div");
        card.classList.add("pokemon-card");
        card.id = `pokemon-${id}`; // Usar ID único para evitar conflictos
        card.draggable = true;

        // Agregar eventos de drag
        card.addEventListener("dragstart", drag);

        const img = document.createElement("img");
        img.src = imageUrl;
        img.alt = name;
        img.classList.add("pokemon-img");

        const cardTitle = document.createElement("h5");
        cardTitle.classList.add("pokemon-name");
        cardTitle.textContent = name.charAt(0).toUpperCase() + name.slice(1);

        // Añadir la imagen y el título a la carta
        card.appendChild(img);
        card.appendChild(cardTitle);

        // Añadir la carta al contenedor de Pokémon
        pokemonGrid.appendChild(card);

        // Notificar al usuario que un nuevo Pokémon se añadió al menú
        console.log(`¡Se añadió ${name} al menú!`);
    }
}

  
    /*// Llamar a la función para cargar Pokémon cuando se cargue la página
    fetchPokemon();*/

  
  // Funciones de Drag and Drop
  function allowDrop(event) {
    event.preventDefault(); // Necesario para permitir la caída
  }
  
  function drag(event) {
    event.dataTransfer.setData("text", event.target.id); // Guardamos el id del Pokémon
  }
  
  function drop(event) {
    event.preventDefault(); // Prevenir el comportamiento por defecto
    const data = event.dataTransfer.getData("text"); // Obtener el id del Pokémon arrastrado
    const pokemon = document.getElementById(data); // Obtener el elemento Pokémon arrastrado
    const slot = event.target; // El slot donde se soltó el Pokémon
  
    // Aseguramos que el slot está vacío (sin contenido)
    if (!slot.hasChildNodes()) {
      // Mover el Pokémon al slot
      slot.appendChild(pokemon);
    }
  }
  

  
  
