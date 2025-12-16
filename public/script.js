const pute = document.querySelector(".pute");

const url = "https://pokeapi.co/api/v2/pokemon/64";
fetch(url, {
  method: "get",
  headers: new Headers({
    "Content-Type": "application/json",
  }),
})
  .then(function (response) {
    // Convert to JSON
    return response.json();
  })
  .then(function (jsonResponse) {
    console.log(jsonResponse);
    pute.innerHTML = `Le pokemon récupéré est ${jsonResponse.name}`;
  });
