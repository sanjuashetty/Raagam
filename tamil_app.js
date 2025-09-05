let play = document.querySelector("#play");
let playIcon = play.querySelector("i");
let next = document.querySelector("#next");
let prev = document.querySelector("#prev");


let audio = ["ta_aud/1.mp3","ta_aud/2.mp3","ta_aud/3.mp3","ta_aud/4.mp3","ta_aud/5.mp3","ta_aud/6.mp3","ta_aud/7.mp3","ta_aud/9.mp3","ta_aud/10.mp3","ta_aud/11.mp3","ta_aud/12.mp3","ta_aud/13.mp3"];
let curr = 0;
let text = ["Vazhithunaiye","Golden Sparrow"," Why This Kolaveri Di?","Rowdy Baby","Megham Karukatha","Snehitane Snehitane","kangal irandal","Adiyae","Hey Minnale","Vaa Vaathi","Aasa Kooda","Anbae Peranbae"];
let songName = document.querySelector("#ii");
songName.textContent = text[curr];

let aud = document.querySelector("#aud");
aud.src = audio[curr];

let image = ["ta_img/1.jpg","ta_img/2.jpg","ta_img/3.jpg","ta_img/4.jpg","ta_img/5.jpg","ta_img/6.jpg","ta_img/7.jpg","ta_img/9.jpeg","ta_img/10.webp","ta_img/11.jpeg","ta_img/12.webp","ta_img/13.jpeg"];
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