// Temporizador para crear Caterpie

// Función para generar un huevo
function generateEgg() {
    

    // Obtiene la zona donde se colocarán los huevos
    const eggZone = document.getElementById('eggZone');
    
    // Crea un nuevo div para el huevo
    const eggIcon = document.createElement('div');
    
    // Añade la clase al div
    eggIcon.classList.add('eggIcon');
    
    // Asigna la imagen de fondo asegurándote de que la ruta sea correcta
    eggIcon.style.backgroundImage = "url('../../static/img/huevo.png')";
    eggIcon.style.backgroundSize = "cover"; // Hace que la imagen se ajuste al tamaño del div
    eggIcon.style.backgroundPosition = "center"; // Centra la imagen dentro del div
    
    // Añade el div del huevo al contenedor
    eggZone.appendChild(eggIcon);
    
    // Después de 10 segundos, generar un Caterpie orbitando (puedes usar una función de eclosión si es necesario)
    setInterval(() => {
        eclosionarHuevo(10); // Suponiendo que la función eclosionarHuevo existe
    }, eggTimer);
}


// Función para generar un Caterpie orbitando
function eclosionarHuevo(index) {
    if (totalPokemonEnPantalla < 0) {
        totalPokemonEnPantalla = 0; // Reseteo
    }
    if (totalPokemonEnPantalla >= maximoPokemonsEnPantalla) return;
    
    const pokemonId = index;
    const orbitDamage = pokemonData[pokemonId].orbitDamage;
    const orbitingPokemon = document.createElement('div');
    orbitingPokemon.className = 'pokemon orbiting-pokemon';
    orbitingPokemon.style.backgroundImage = `url(${pokemonImages[index - 1]})`;
    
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
        spiralAtaque(angle,orbitingPokemon,orbitDamage) // Este parámetro asegura que el evento se ejecute solo una vez        
    });
    setTimeout(function () {
        // Establecemos el ángulo calculado como el nuevo valor de --start-angle
        spiralAtaque(startAngle,orbitingPokemon,orbitDamage) // Este parámetro asegura que el evento se ejecute solo una vez        
    }, 10000);
}

