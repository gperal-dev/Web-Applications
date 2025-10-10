function spawnPokeball(position) {
    const pokeball = document.createElement('div');
    pokeball.className = 'pokeball';
    pokeball.style.left = `${position.x + 250}px`;
    pokeball.style.top = `${position.y + 250}px`;
    pokemonContainer.appendChild(pokeball);

    pokeball.style.animation = 'circleFly 1s ease-out';

    pokeball.addEventListener('animationend', () => {
        pokeball.remove();
    });
}