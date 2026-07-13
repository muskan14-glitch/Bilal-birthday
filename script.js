// ===============================
// ELEMENTS
// ===============================

const startBtn = document.getElementById("startBtn");
const nextBtn = document.getElementById("nextBtn");

const welcome = document.getElementById("welcome");
const letter = document.getElementById("letter");
const gallery = document.getElementById("gallery");
const finalPage = document.getElementById("final");

const typing = document.getElementById("typing");

const bgMusic = document.getElementById("bgMusic");


// ===============================
// LOVE LETTER
// ===============================

const message = `Happy 23rd Birthday My Janoo Bilal ❤️

Today is one of the most beautiful days because it's the day my favourite person came into this world.

I pray that Allah always protects you, blesses you with happiness, success, good health and endless smiles.

No matter what happens in life...

You'll always have a very special place in my heart.

Thank you for every smile...
every memory...
every little moment.

Happy Birthday once again.

May all your dreams come true.

Forever in my prayers...

❤️ Muskan`;


// ===============================
// OPEN SURPRISE
// ===============================

startBtn.onclick = () => {

welcome.style.display = "none";

letter.classList.remove("hidden");

typing.innerHTML = "";

let i = 0;

function typeWriter(){

if(i < message.length){

typing.innerHTML += message.charAt(i);

i++;

setTimeout(typeWriter,35);

}

}

typeWriter();


// MUSIC

if(bgMusic){

bgMusic.play().catch(()=>{});

}

};


// ===============================
// NEXT BUTTON
// ===============================

nextBtn.onclick = () => {

letter.style.display="none";

gallery.classList.remove("hidden");

};
// ===============================
// PHOTO SLIDER
// ===============================

const sliderImage = document.getElementById("sliderImage");

const photos = [
"images/pic1.jpg",
"images/pic2.jpg",
"images/pic3.jpg",
"images/pic4.jpg",
"images/pic5.jpg",
"images/pic6.jpg",
"images/pic7.jpg"
];

let current = 0;

const nextPhoto = document.getElementById("nextPhoto");
const prevBtn = document.getElementById("prevBtn");

function showPhoto(){

sliderImage.src = photos[current];

}

nextPhoto.onclick = ()=>{

current++;

if(current >= photos.length){

gallery.style.display="none";

finalPage.classList.remove("hidden");

return;

}

showPhoto();

}

prevBtn.onclick = ()=>{

current--;

if(current < 0){

current = 0;

}

showPhoto();

}


// ===============================
// AUTO SLIDER
// ===============================

setInterval(()=>{

if(!gallery.classList.contains("hidden")){

current++;

if(current >= photos.length){

current = 0;

}

showPhoto();

}

},5000);


// ===============================
// CONFETTI
// ===============================

function confetti(){

for(let i=0;i<80;i++){

let c=document.createElement("div");

c.innerHTML="✨";

c.style.position="fixed";

c.style.left=Math.random()*100+"vw";

c.style.top="-20px";

c.style.fontSize=(10+Math.random()*25)+"px";

c.style.animation="fall 4s linear forwards";

document.body.appendChild(c);

setTimeout(()=>{

c.remove();

},4000);

}

}

startBtn.addEventListener("click",confetti);


// ===============================
// END
// ===============================