//Evento click en pokemon central
centralPokemon.addEventListener('click', clickPokemonCentral);

//Evento Funcionalidades Hover, Click pokemon central


centralPokemon.addEventListener('mouseover', () => {
  
  centralPokemon.style.transform = "scale(1.1)";
});
centralPokemon.addEventListener('mouseout', () => {
  
  centralPokemon.style.transform = "scale(1)";
});
centralPokemon.addEventListener('mousedown', () => {
  
  centralPokemon.style.transform = "scale(0.9)";
});
centralPokemon.addEventListener('mouseup', () => {
  
  centralPokemon.style.transform = "scale(1.1)";
});