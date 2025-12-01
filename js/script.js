// VARIAVEIS GLOBAIS
const pokemonImage = document.querySelector(".pokemon__image");
const pokemonNumber = document.querySelector(".pokemon__number");
const pokemonName = document.querySelector(".pokemon__name");
const form = document.querySelector(".form");
const input = document.querySelector(".input__search");
const buttonPrev = document.querySelector(".btn-prev");
const buttonNext = document.querySelector(".btn-next");

let searchPokemon = 1;

//Conectar E Capturar As Informções da PokeApi

const fetchPokemon = async (pokemon) => {

     const APIResponse = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemon}`);

     if (APIResponse.status === 200) {

     const data = await APIResponse.json();

     return data;

     }
};

//renderizar pokemon na tela
const renderPokemon = async (pokemon) => {

     const data = await fetchPokemon(pokemon); 

     console.log(data)

     if (data.id < 10) data.id = "0" + data.id;

     pokemonNumber.innerHTML = data.id;
     pokemonName.innerText = data.name;
     pokemonImage.src = data.sprites.versions["generation-v"]["black-white"].animated.front_default;
     searchPokemon = data.id;
     
};

form.addEventListener("submit", (event) => {

     event.preventDefault();

     renderPokemon(input.value.toLowerCase());
});

buttonPrev.addEventListener("click", () => {

     if (searchPokemon > 1) {
          
     searchPokemon -= 1;

     renderPokemon(searchPokemon);
     }
});


buttonNext.addEventListener("click", () => {

     searchPokemon += 1;

     renderPokemon(searchPokemon);
});

renderPokemon(searchPokemon);