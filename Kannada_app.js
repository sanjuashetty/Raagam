let play = document.querySelector("#play");
let playIcon = play.querySelector("i");
let next = document.querySelector("#next");
let prev = document.querySelector("#prev");


let audio = ["Kannada_audio/one.mp3","Kannada_audio/two.mp3","Kannada_audio/three.mp3","Kannada_audio/four.mp3","Kannada_audio/five.mp3","Kannada_audio/six.mp3","Kannada_audio/seven.mp3","Kannada_audio/eight.mp3","Kannada_audio/nine.mp3","Kannada_audio/ten.mp3","Kannada_audio/11.mp3","Kannada_audio/12.mp3","Kannada_audio/13.mp3","Kannada_audio/14.mp3","Kannada_audio/15.mp3","Kannada_audio/16.mp3","Kannada_audio/17.mp3","Kannada_audio/18.mp3","Kannada_audio/19.mp3","Kannada_audio/20.mp3","Kannada_audio/21.mp3","Kannada_audio/22.mp3","Kannada_audio/23.mp3","Kannada_audio/24.mp3","Kannada_audio/25.mp3","Kannada_audio/26.mp3","Kannada_audio/27.mp3","Kannada_audio/28.mp3","Kannada_audio/29.mp3","Kannada_audio/30.mp3"];
let curr = 0;

let text = ["Amruthadhare","Nenne Tanaka","Preethse Anta","Hrudayake Hedarike","Nange Allava","Ellellu Oduva Manase","Jagave neenu","Ninna gungalli","Paravashanadenu","Mental Ho Jawa","Matthe maleyagide","Hoovina santhege","Belakina Kavithe","Singara Siriye","Munjaane manjalli","Bangle Bangari","Innunu Bekagide","Nee Nanna Olavu","Marali Manasaagide","Kaagadada Doniyall","Marethuhoyithe Nannaya","Kavithe Kavithe","Arere Avala Naguva","Ee Sanje Yakagide","Yenendu Hesaridali","Tunturu","Aalochanae","Chanduthiya Pakkadali","Sole of DIA","Upavasa ee kannige"];
let songName = document.querySelector("#ii");
songName.textContent = text[curr];

let aud = document.querySelector("#aud");
aud.src = audio[curr];

let image = ["Kannada_img/one.jpg","Kannada_img/two.jpg","Kannada_img/three.jpg","Kannada_img/four.jpg","Kannada_img/five.jpeg","Kannada_img/six.jpg","Kannada_img/seven.jpg","Kannada_img/eight.jpg","Kannada_img/nine.jpg","Kannada_img/ten.jpg","Kannada_img/11.webp","Kannada_img/12.jpeg","Kannada_img/13.jpeg","Kannada_img/14.webp","Kannada_img/15.webp","Kannada_img/16.jpg","Kannada_img/17.webp","Kannada_img/18.webp","Kannada_img/19.jpg","Kannada_img/20.jpeg","Kannada_img/21.jpeg","Kannada_img/22.jpg","Kannada_img/23.jpg","Kannada_img/24.webp","Kannada_img/25.jpg","Kannada_img/26.jpg","Kannada_img/27.webp","Kannada_img/28.jpeg","Kannada_img/29.jpg","Kannada_img/30.jpg"];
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
