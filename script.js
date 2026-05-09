const urlFilmes = "https://api.themoviedb.org/3/movie/now_playing?language=pt-BR&page=1";
const urlGeneros = "https://api.themoviedb.org/3/genre/movie/list?language=pt-BR";

const TOKEN = "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIyNGI2MDRhOGRkMmRkOWY5OGIwNDdkYzRmNWRlYTMwNyIsIm5iZiI6MTc3NzU1OTUzMS41NjQ5OTk4LCJzdWIiOiI2OWYzNjdlYjZkNDY1NTZkOGViNzIxN2YiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.7npxWyEU6UXnx4APUvFFLrAUtpMmatya1bbelWCNzKY";

const listaFilmes = document.getElementById("listaFilmes");
const mensagem = document.getElementById("mensagem");
const busca = document.getElementById("busca");

let filmes = [];
let generos = [];

async function buscarFilmes() {

    try {

        const respostaFilmes = await fetch(urlFilmes, {
            method: "GET",
            headers: {
                accept: "application/json",
                Authorization: `Bearer ${TOKEN}`
            }
        });

        const respostaGeneros = await fetch(urlGeneros, {
            method: "GET",
            headers: {
                accept: "application/json",
                Authorization: `Bearer ${TOKEN}`
            }
        });

        const dadosFilmes = await respostaFilmes.json();
        const dadosGeneros = await respostaGeneros.json();

        filmes = dadosFilmes.results;
        generos = dadosGeneros.genres;

        mensagem.textContent = "Filmes carregados com sucesso.";
        mostrarFilmes(filmes);

    } catch (erro) {

        console.log(erro);
        mensagem.textContent = "Erro ao carregar os filmes.";
    }
}

function mostrarFilmes(lista) {

    listaFilmes.innerHTML = "";
    lista.forEach(function(filme) {

        const divFilme = document.createElement("div");
        divFilme.classList.add("filme");

        let imagemFilme = "";

        if (filme.poster_path) {
            imagemFilme = "https://image.tmdb.org/t/p/w185" + filme.poster_path;
        }

        const nomesGeneros = filme.genre_ids.map(function(idGenero) {
            const generoEncontrado = generos.find(function(genero) {

                return genero.id === idGenero;
            });

            if (generoEncontrado) {
                return generoEncontrado.name;
            }

            return "Gênero não encontrado";
        });

        const textoGeneros = nomesGeneros.join(", ");

        divFilme.innerHTML = `
            ${
                filme.poster_path
                ? `<img src="${imagemFilme}" alt="${filme.title}">`
                : `<p>Imagem não disponível</p>`
            }

            <h2>${filme.title}</h2>

            <p>${filme.overview}</p>

            <p>
                <strong>Gêneros:</strong> ${textoGeneros}
            </p>
        `;

        listaFilmes.appendChild(divFilme);

    });
}

busca.addEventListener("input", function() {

    const textoDigitado = busca.value.toLowerCase();

    const filmesFiltrados = filmes.filter(function(filme) {

        return filme.title.toLowerCase().includes(textoDigitado) ||
               filme.overview.toLowerCase().includes(textoDigitado);

    });

    mostrarFilmes(filmesFiltrados);

});

buscarFilmes();