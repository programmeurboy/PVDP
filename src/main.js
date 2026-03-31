/** @type {HTMLCanvasElement} */
const canvas = document.getElementById('renderer');
const ctx = canvas.getContext('2d');

const question = document.getElementById('question');
const input = document.getElementById('input');

let Background = ctx.createLinearGradient(0, 0, 0, canvas.height);
Background.addColorStop(0, '#64adff');
Background.addColorStop(1, '#006aff');

let gameOver = false;
let TimeStamp = 0;
let doing = 0;
let visText = new Image();
visText.src = "../assets/vis.png";
let haaiText = new Image();
haaiText.src = "../assets/haai.png";
let bubbleText = new Image();
bubbleText.src = "../assets/bubble.png";

let data; fetch("../data/questions.json").then(res => res.json()).then(json => {data = json;}).then(() => {
    doing = Math.floor(Math.random() * data.length);
    question.innerText = data[doing].question;
});

class Enemies {
    constructor() {
        this.w = 128 + Math.random() * 128;
        this.h = haaiText.height / haaiText.width * this.w;
        this.x = canvas.width + 100;
        this.y = Math.random() * (canvas.height - this.h);
        this.speed = 5 + Math.random() * 20;
    }
    update(Delta)
    {
        this.x -= this.speed * Delta;

        if (this.x <= 160 && gameOver === false) {
            window.location.href = window.location.href;
            gameOver = true;
        }
    }
    draw()
    {
        ctx.drawImage(haaiText, this.x, this.y, this.w, this.h);
    }
}

let array = [new Enemies];
setInterval(() => {
    array.push(new Enemies);
}, 15000);

class Bubble {
    constructor() {
        this.x = Math.random() * (canvas.width - 32);
        this.y = 1080;
    }
    update(Delta)
    {
        this.y -= 100 * Delta;
        if (this.y <= -32) {
            arrayB.splice(arrayB.indexOf(this), 1);
        }
    }
    draw()
    {
        ctx.drawImage(bubbleText, this.x, this.y, 32, 32);
    }
}

let arrayB = [new Bubble];
setInterval(() => {
    arrayB.push(new Bubble);
}, 1000);

input.addEventListener('keydown', (e) => {
    if (e.key === "Enter") {
        if (input.value.toLowerCase() === data[doing].answer.toLowerCase()) {

            let dichtbijste;
            for (let i = 0; i < array.length; i++)
            {
                if (!dichtbijste || array[i].x < dichtbijste.x) {
                    dichtbijste = array[i];
                }
            }

            array.splice(array.indexOf(dichtbijste), 1);
        }
        else {
            input.style.animation = "shake 0.5s";
            input.value = '';
            input.placeholder =  data[doing].answer;
            setTimeout(() => {
                input.style.animation = "";
                input.placeholder = "Antwoord...";
            }, 500);
        }

        doing = Math.floor(Math.random() * data.length);
        question.innerText = data[doing].question;
        input.value = '';
    }
});

function resizeCanvas() {
    if (window.innerWidth / window.innerHeight >= 16 / 9)
        {
        canvas.style.height = window.innerHeight + "px";
        canvas.style.width =  window.innerHeight * (16 / 9) + "px";
        question.style.fontSize = (window.innerHeight * 0.05) + "px";
        input.style.fontSize = (window.innerHeight * 0.04) + "px";
    } else
        {
            canvas.style.width = window.innerWidth + "px";
            canvas.style.height = window.innerWidth * (9 / 16) + "px";
        question.style.fontSize = (window.innerWidth * 0.05 * (9 / 16)) + "px";
        input.style.fontSize = (window.innerWidth * 0.04 * (9 / 16)) + "px";
    }
        
    input.style.top = canvas.getBoundingClientRect().bottom - input.getBoundingClientRect().height + "px";
    question.style.top = canvas.getBoundingClientRect().top + "px";
}

function MainLoop(time) {
    let Delta = (time - TimeStamp) / 1000;
    TimeStamp = time;

    for (let i = 0; i < array.length; i++) {
        array[i].update(Delta);
    }

    for (let i = 0; i < arrayB.length; i++) {
        arrayB[i].update(Delta);
    }
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = Background;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(visText, 128, Math.sin(Date.now() / 1000) * 50 + (canvas.height / 2 - visText.height / 16), visText.width / 8, visText.height / 8);
    for (let i = 0; i < array.length; i++) {
        array[i].draw();
    }
    for (let i = 0; i < arrayB.length; i++) {
        arrayB[i].draw();
    }

    requestAnimationFrame(MainLoop);
}

resizeCanvas();
requestAnimationFrame(MainLoop);

ctx.fillStyle = 'black';
window.addEventListener('resize', resizeCanvas);