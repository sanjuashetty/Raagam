let play = document.querySelector("#play");
let playIcon = play.querySelector("i");
let next = document.querySelector("#next");
let prev = document.querySelector("#prev");


let audio = ["t_aud/1.mp3","t_aud/2.mpeg","t_aud/3.mpeg","t_aud/4.mpeg","t_aud/5.mpeg","t_aud/6.mpeg","t_aud/7.mpeg","t_aud/8.mpeg","t_aud/9.mpeg","t_aud/10.mpeg","t_aud/11.mpeg","t_aud/13.mpeg","t_aud/14.mpeg","t_aud/15.mpeg","t_aud/16.mpeg","t_aud/17.mpeg","t_aud/18.mpeg","t_aud/19.mp3"];
let curr = 0;

let text = ["Vellake","Apudo Ipudo","Maate Vinaduga","Inkem Inkem Kaavaale","Chiru Chiru","Pillaa raa","Vachinde","Idedo bangundi","Ramulo Ramula","Inthandham","Kurchi Madathapetti","Kissik","Peelings","Chuttamalle","Kalaavathi","Undiporaadhey","Dj Tillu","Samajavaragaman"];
let songName = document.querySelector("#ii");
songName.textContent = text[curr];

let aud = document.querySelector("#aud");
aud.src = audio[curr];

let image = ["t_img/1.jpg","t_img/2.jpg","t_img/3.jpg","t_img/4.jpg","t_img/5.jpg","t_img/6.jpeg","t_img/7.jpg","t_img/8.jpg","t_img/9.jpeg","t_img/10.jpg","t_img/11.jpg","t_img/13.jpeg","t_img/14.jpg","t_img/15.jpeg","t_img/16.jpeg","t_img/17.jpeg","t_img/18.jpeg","t_img/19.jpg"];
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