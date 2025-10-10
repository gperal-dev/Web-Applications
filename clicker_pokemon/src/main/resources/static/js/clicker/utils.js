function updateCounters() {
    document.getElementById('clickCount').textContent = `${totalclickCount}`;
    console.log(`Pokémon vencidos: ${totalPokemonDefeated}`);
    console.log(`Clics en Pokémon Actual : ${clickCurrentPokemonNumber}`);
    console.log(`Pokémon en pantalla: ${totalPokemonEnPantalla}`);

    if (totalclickCount >= eggCounter * eggGenerationInterval) {

        if (eggCounter != maxEggs) {
            eggCounter++;
            generateEgg();
        }
    }
}

function getPokemonId(imageUrl) {
    const parts = imageUrl.split('/');
    return parseInt(parts[parts.length - 1].split('.')[0], 10);
}

function getRandomPosition() {
    const angle = Math.random() * 2 * Math.PI;
    const radius = 250; // Distancia del centro
    return {
        x: Math.cos(angle) * radius,
        y: Math.sin(angle) * radius,
    };
}


function spiralAtaque(angle,orbitingPokemon,orbitDamage){
    // Establecemos el ángulo calculado como el nuevo valor de --start-angle
    orbitingPokemon.style.setProperty('--start-angle', `${angle}deg`);
    // Aplicar la animación
    orbitingPokemon.style.animation = 'spiralFall 3s ease-in-out';
    orbitingPokemon.style.transform = 'rotate(720deg)';
    orbitingPokemon.addEventListener('animationend', () => {
        clickCurrentPokemonNumber += orbitDamage;
        totalclickCount += orbitDamage;
    
        if (clickCurrentPokemonNumber < clicksForNextPokemon) {
            triggerCentralPokemonHit();
        }
        if (clickCurrentPokemonNumber >= clicksForNextPokemon) {
            clickCurrentPokemonNumber = 0;
            totalPokemonDefeated++;
            triggerPokemonDefeatAnimation();
        }
        if (totalPokemonEnPantalla > 0) {
            totalPokemonEnPantalla--;
        }
        updateCounters();
    
        orbitingPokemon.remove(); // Elimina el Pokémon
    }, { once: true }); // Este parámetro asegura que el evento se ejecute solo una vez
    
}


