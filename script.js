// Typing Love Message
const message = 
"I may be far from you...\n" +
"but my heart is always with you.\n" +
"You are my peace, my smile,\n" +
"and my forever love 🌹";

let i = 0;
const speed = 70;
const typing = document.getElementById("typing");

function typeEffect(){
    if(i < message.length){
        typing.innerHTML += message[i] === "\n" ? "<br>" : message[i];
        i++;
        setTimeout(typeEffect, speed);
    }
}

typeEffect();


// Floating Emojis
const emojis = ["💕","🌹","🌺","💖","💘"];

function createEmoji(){
    const span = document.createElement("span");
    span.classList.add("floating");
    span.innerHTML = emojis[Math.floor(Math.random()*emojis.length)];
    span.style.left = Math.random()*100 + "vw";
    span.style.animationDuration = (5 + Math.random()*5) + "s";
    span.style.fontSize = (20 + Math.random()*30) + "px";
    document.body.appendChild(span);

    setTimeout(()=>{
        span.remove();
    }, 10000);
}

setInterval(createEmoji, 400);