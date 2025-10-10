//Cambiar pokemon central
function changeCentralPokemon() {
    createPokemonCard(getPokemonId(currentPokemonImage),currentPokemonImage,pokemonData[getPokemonId(currentPokemonImage)].name)
    defeatedPokemonImage = currentPokemonImage;
    currentPokemonImage = pokemonImages[Math.floor(Math.random() * pokemonImages.length)];
    const pokemonId = getPokemonId(currentPokemonImage);
    clicksForNextPokemon = pokemonData[pokemonId].clicksToDefeat;
    centralPokemon.style.backgroundImage = `url(${currentPokemonImage})`;
    triggerPokemonAppearAnimation();
}

//Click en pokemon central
function clickPokemonCentral() {
    totalclickCount++;
    clickCurrentPokemonNumber++;
    updateCounters();
    const randomPosition = getRandomPosition();
    spawnPokeball(randomPosition);
    if (clickCurrentPokemonNumber >= clicksForNextPokemon) {
        clickCurrentPokemonNumber = 0;
        totalPokemonDefeated++;
        updateCounters();
        triggerPokemonDefeatAnimation();
    }
}


//Generar Pokemon orbitando
function generarPokemonOrbitando() {
    if (totalPokemonEnPantalla < 0) {
        totalPokemonEnPantalla = 0; // Reseteo
    }
    if (totalPokemonEnPantalla >= maximoPokemonsEnPantalla) return;
    const pokemonId = getPokemonId(defeatedPokemonImage);
    const orbitDamage = pokemonData[pokemonId].orbitDamage;
    const orbitingPokemon = document.createElement('div');
    orbitingPokemon.className = 'pokemon orbiting-pokemon';
    orbitingPokemon.style.backgroundImage = `url(${defeatedPokemonImage})`;
    const startAngle = Math.random() * 360;
    orbitingPokemon.style.setProperty('--start-angle', `${startAngle}deg`);
    // Almacenar el ángulo en un atributo de datos
    orbitingPokemon.setAttribute('data-angle', startAngle);
    pokemonContainer.appendChild(orbitingPokemon);
    totalPokemonEnPantalla++;
    updateCounters();
    orbitingPokemon.addEventListener("click", (event) => {
        // Obtenemos las coordenadas del clic dentro del contenedor
        const rect = pokemonContainer.getBoundingClientRect();
        const clickX = event.clientX - rect.left;  // Coordenada X relativa al contenedor
        const clickY = event.clientY - rect.top;   // Coordenada Y relativa al contenedor
        // Calculamos las coordenadas del centro del contenedor
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        // Calculamos el ángulo entre el clic y el centro del contenedor
        const deltaX = clickX - centerX;
        const deltaY = clickY - centerY;
        // Usamos la función Math.atan2 para calcular el ángulo en radianes y luego lo convertimos a grados
        const angle = Math.atan2(deltaY, deltaX) * (180 / Math.PI);
        spiralAtaque(angle,orbitingPokemon,orbitDamage);
    });
}



//Eventos Golpear, Eliminar y aparecer pokemon central
function triggerCentralPokemonHit() {
    // Obtener las coordenadas del Pokémon central
    const pokemonRect = centralPokemon.getBoundingClientRect();
    const pokemonCenterX = pokemonRect.left + pokemonRect.width / 2;
    const pokemonCenterY = pokemonRect.top + pokemonRect.height / 2;

    // Aplicar animación de "golpe" al Pokémon central
    centralPokemon.style.animation = 'centralPokemonHit 0.5s ease';

    // Generar partículas de impacto
    for (let i = 0; i < 10; i++) {
        const particle = document.createElement('div');
        particle.className = 'hit-effect';

        // Dirección aleatoria para las partículas
        const angle = Math.random() * 2 * Math.PI; // Dirección aleatoria
        const radius = 100; // Distancia máxima del movimiento

        // Calcular desplazamiento usando el ángulo aleatorio
        const offsetX = Math.cos(angle) * radius;
        const offsetY = Math.sin(angle) * radius;

        // Establecer las posiciones de las partículas en relación con el Pokémon
        particle.style.setProperty('--x-offset', `${offsetX}px`);
        particle.style.setProperty('--y-offset', `${offsetY}px`);
        particle.style.left = `${pokemonCenterX}px`;
        particle.style.top = `${pokemonCenterY}px`;

        // Añadir la partícula al DOM
        document.body.appendChild(particle);

        // Eliminar la partícula después de la animación
        particle.addEventListener('animationend', () => particle.remove());
    }

    // Eliminar la animación de golpe después de ejecutarse
    centralPokemon.addEventListener('animationend', () => {
        centralPokemon.style.animation = '';
    });
}


function triggerPokemonDefeatAnimation() {
    const centralPokemon = document.getElementById('centralPokemon');

    // Añadir la animación de desaparición
    centralPokemon.style.animation = 'fadeToBlackAndShrink 1s ease forwards';

    // Esperar a que termine la animación
    centralPokemon.addEventListener('animationend', function handleFadeEnd() {
        // Limpiar la animación anterior
        centralPokemon.style.animation = '';
        centralPokemon.removeEventListener('animationend', handleFadeEnd);

        // Cambiar al siguiente Pokémon con animación de vuelta

        changeCentralPokemon();
        // Cambiar al siguiente Pokémon
        triggerPokemonAppearAnimation();

        generarPokemonOrbitando();// Activar la animación de vuelta
    });
}


function triggerPokemonAppearAnimation() {
    const centralPokemon = document.getElementById('centralPokemon');

    // Añadir la animación de aparición
    centralPokemon.style.animation = 'growFromSmall 1s ease forwards';
}



