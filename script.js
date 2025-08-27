const container = document.querySelector(".container");
const butt = document.querySelector(".add");

let count = 1;

butt.addEventListener("click", () => {
  const newCart = document.createElement("div");
  newCart.classList.add("cart");

  // Create and append 100 Pokémon images
  
    const image = document.createElement("img");
    image.src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${count}.png`;
    count++
    image.classList.add("image");
    newCart.append(image);
 

  container.append(newCart);
});
