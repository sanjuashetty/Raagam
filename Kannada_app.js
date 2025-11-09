let play = document.querySelector("#play");
let playIcon = play.querySelector("i");
let next = document.querySelector("#next");
let prev = document.querySelector("#prev");


let audio = ["Kannada_audio/one.mp3","Kannada_audio/two.mp3","Kannada_audio/five.mp3"];
let curr = 0;

let text = ["Amruthadhare","Nenne Tanaka","Nange Allava"];
let songName = document.querySelector("#ii");
songName.textContent = text[curr];

let aud = document.querySelector("#aud");
aud.src = audio[curr];

let image = ["Kannada_img/one.jpg","Kannada_img/two.jpg","Kannada_img/five.jpeg"];
let img = document.querySelector("#imgg");
img.src = image[curr];

play.addEventListener("click",playy);





function playy(){
    if(aud.paused){
        aud.play();
        playIcon.classList.remove("bi-play-fill");
        playIcon.classList.add("bi-pause-fill");

        img.classList.add("flip");
        img.addEventListener("animationend", () => {
            img.classList.remove("flip"); // remove to allow next flip
        }, { once: true });

    } else {
        aud.pause();
        playIcon.classList.remove("bi-pause-fill");
        playIcon.classList.add("bi-play-fill");
    }
}


next.addEventListener("click",nextt);
prev.addEventListener("click",prevv);

function nextt(){
    curr = (curr+1) % audio.length;
    aud.src = audio[curr];
    img.src = image[curr];
    songName.textContent = text[curr];
    playy();
}

function prevv(){
    curr = (curr-1 + audio.length) % audio.length;
    aud.src = audio[curr];
    img.src = image[curr];
    songName.textContent = text[curr];
    playy();
}

let seek = document.querySelector("#seek");

// When metadata is loaded, set max range to song duration
aud.addEventListener("loadedmetadata", () => {
    seek.max = Math.floor(aud.duration);
});

// While song is playing, move the range slider
aud.addEventListener("timeupdate", () => {
    seek.value = Math.floor(aud.currentTime);
});

// When user drags the slider, update song position
seek.addEventListener("input", () => {
    aud.currentTime = seek.value;
});

aud.addEventListener("ended", () => {
    nextt();
});
