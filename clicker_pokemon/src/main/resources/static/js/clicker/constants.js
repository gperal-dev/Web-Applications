// Constantes y datos predefinidos
const pokemonImages = [
    'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/1.png', // Bulbasaur
    'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/2.png', // Ivysaur
    'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/3.png', // Venusaur
    'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/4.png', // Charmander
    'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/5.png', // Charmeleon
    'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/6.png', // Charizard
    'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/7.png', // Squirtle
    'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/8.png', // Wartortle
    'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/9.png', // Blastoise
    'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10.png' // Caterpie
];

const pokemonData = {
    1: { name: 'Bulbasaur', stage: 'basic', clicksToDefeat: 10, orbitDamage: 4 },
    2: { name: 'Ivysaur', stage: 'middle', clicksToDefeat: 40, orbitDamage: 20 },
    3: { name: 'Venusaur', stage: 'final', clicksToDefeat: 60, orbitDamage: 30 },
    4: { name: 'Charmander', stage: 'basic', clicksToDefeat: 10, orbitDamage: 4 },
    5: { name: 'Charmeleon', stage: 'middle', clicksToDefeat: 40, orbitDamage: 20 },
    6: { name: 'Charizard', stage: 'final', clicksToDefeat: 60, orbitDamage: 30 },
    7: { name: 'Squirtle', stage: 'basic', clicksToDefeat: 10, orbitDamage: 4 },
    8: { name: 'Wartortle', stage: 'middle', clicksToDefeat: 40, orbitDamage: 20 },
    9: { name: 'Blastoise', stage: 'final', clicksToDefeat: 60, orbitDamage: 30 },
    10: { name: 'Caterpie', stage: 'basic', clicksToDefeat: 2, orbitDamage: 2 },
};

let totalclickCount = 0;
let clickCurrentPokemonNumber = 0;
let totalPokemonDefeated = 0;
let totalPokemonEnPantalla = 0;

let clicksForNextPokemon = 10;
let maximoPokemonsEnPantalla = 500;

let maxEggs=7;
let eggCounter = 1; // Contador de clics para generar huevos
let eggGenerationInterval = 10; // Huevos cada 100 clics
let eggTimer = 10000; 

let currentPokemonImage = pokemonImages[0];
let defeatedPokemonImage = null;



const centralPokemon = document.getElementById('centralPokemon');
const pokemonContainer = document.querySelector('.pokemon-container');
centralPokemon.style.backgroundImage = `url(${currentPokemonImage})`;

//Pokemon central por encima de todos
centralPokemon.style.zIndex = "100";




