const movieArray = [
    {
        cover: "./images/poster1-blur.jpg",
        riddle: "./images/movie1-riddle.jpeg",
        name: "Top Gun",
        hint: "Where is that gun positioned?",
        alt: "A gun on top of a box."
    },
    {
        cover: "./images/poster2-blur.jpg",
        riddle: "./images/movie2-riddle.jpeg",
        name: "Doctor Strange",
        hint: "Think of synonyms for 'weird'.",
        alt: "A doctor, and a question mark."
    },
    {
        cover: "./images/poster3-blur.jpg",
        riddle: "./images/movie3-riddle.jpeg",
        name: "Blade Runner",
        hint: "The word is not 'sword'.",
        alt: "A sword, then a person running."
    },
    {
        cover: "./images/poster4-blur.jpg",
        riddle: "./images/movie4-riddle.jpeg",
        name: "Project Hail Mary",
        hint: "That's a very specific person on the right. Who is it?",
        alt: "A projector, then a hail storm, then the virgin Mary."
    },
    {
        cover: "./images/poster5-blur.jpg",
        riddle: "./images/movie5-riddle.jpeg",
        name: "Goosebumps",
        hint: "What appears on your skin when you get cold?",
        alt: "A goose, then a bumpy texture."
    },
    {
        cover: "./images/poster6-blur.jpg",
        riddle: "./images/movie6-riddle.jpeg",
        name: "How to Train Your Dragon",
        hint: "The question mark represents an adverb like 'when' or 'why'.",
        alt: "A question mark, two fingers, a train, a finger pointing at you, and a dragon."
    },
    {
        cover: "./images/poster7-blur.jpg",
        riddle: "./images/movie7-riddle.jpeg",
        name: "Space Jam",
        hint: "'Planet' is not in the title.",
        alt: "Outer space, and a jar of jam."
    },
    {
        cover: "./images/poster8-blur.jpg",
        riddle: "./images/movie8-riddle.jpeg",
        name: "Beetlejuice",
        hint: "Apple, orange, grape, are all types of...?",
        alt: "A beetle, then pouring some juice."
    },
    {
        cover: "./images/poster9-blur.jpg",
        riddle: "./images/movie9-riddle.jpeg",
        name: "Coraline",
        hint: "That's not a bush or a tree.",
        alt: "Some coral, and then a line."
    },
    {
        cover: "./images/poster10-blur.jpeg",
        riddle: "./images/movie10-riddle.jpeg",
        name: "Howl's Moving Castle",
        hint: "What is that wolf doing?",
        alt: "A howling wolf, someone moving, and then a castle."
    }
]

let random = Math.floor(Math.random() * movieArray.length);
let randomMovie = movieArray[random];
let numOfLives = 3;

document.querySelector("#searchbutton").addEventListener("click", () => {
    let inputText = document.querySelector(".searchbar input").value;
    
    if (inputText.toLowerCase() === randomMovie.name.toLowerCase()) {
        randomMovie.cover = randomMovie.cover.replace("blur", "clear");
        displayMovieAndRiddle();
    }
    else {
        numOfLives -= 1;
        showThemHearts();
    }
});

function showThemHearts() {
    const heartPlace = document.querySelector(".heartsGoHere");
    heartPlace.innerHTML = "";

    if (numOfLives == 3) {
        heartPlace.innerHTML = `
            <p>❤️❤️❤️</p>
        `
    } else if (numOfLives == 2) {
        heartPlace.innerHTML = `
            <p>❤️❤️</p>
        `
    } else if (numOfLives == 1) {
        heartPlace.innerHTML = `
            <p>❤️</p>
            <p id="hintText">${randomMovie.hint}</p>
        `
    } else if (numOfLives == 0) {
        numOfLives = 3;
        random = Math.floor(Math.random() * movieArray.length);
        randomMovie = movieArray[random];
        displayMovieAndRiddle();
        showThemHearts();
    }
}

function displayMovieAndRiddle() {
    const container = document.querySelector(".contentGoesHere");
    container.innerHTML = "";

    container.innerHTML += `
        <img src="${randomMovie.riddle}" alt="${randomMovie.alt}">
        <img src="${randomMovie.cover}" alt="A movie poster that is kept secret for gameplay purposes.">
    `
}

displayMovieAndRiddle();
showThemHearts();