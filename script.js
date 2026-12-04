const video = document.getElementById("video");
const emoji = document.getElementById("emoji");
const emotionText = document.getElementById("emotion-text");

async function loadModels() {
    await faceAPI.nets.tinyFaceDetector.loadFromUri('./models');
    await faceAPI.nets.faceExpressionNet.loadFromUri('./models');
}

async function startCamera () {
    const stream = await navigator.mediaDevices.getUserMedia({
        video: true
    })

    video.srcObject = stream;
}

async function detectEmotion () {
    const deteccion = await faceapi.detectSingleFace(
        video,
        new faceAPI.TinyFaceDetectorOptions()
    )
    .withFaceExpressions();
    if(deteccion) {
        const expression = deteccion.expressions;

        console.log(expression);

        const mainemotion = getMainEmotion(expression);

        updateUI(mainemotion);
    }
}

function updateUI(emotion) {
    // Emojis por emociÃ³n
    const emojis = {
        happy: "ðŸ˜„",
        sad: "ðŸ˜¢",
        angry: "ðŸ˜¡",
        surprised: "ðŸ˜²",
        fearful: "ðŸ˜¨",
        disgusted: "ðŸ¤¢",
        neutral: "ðŸ˜"
    };


    // Textos bonitos
    const texts = {
        happy: "Felicidad",
        sad: "Tristeza",
        angry: "Enojo",
        surprised: "Sorpresa",
        fearful: "Miedo",
        disgusted: "Desagrado",
        neutral: "Neutral"
    };

    emoji.textContent = emojis[emotion];
    emotionText.textContent = texts[emotion];
}

function getMainEmotion(expressions) {


    // Valor inicial
    let maxValue = 0;


    // EmociÃ³n inicial
    let mainEmotion = "neutral";


    // Recorre cada emociÃ³n
    for (let emotion in expressions) {


        // Si encuentra una emociÃ³n mayor
        if (expressions[emotion] > maxValue) {


            // Guarda el valor mÃ¡s alto
            maxValue = expressions[emotion];


            // Guarda emociÃ³n principal
            mainEmotion = emotion;
        }
    }


    return mainEmotion;
}

async function init() {
    await loadModels();
    await startCamera();
    setInterval(detectEmotion, 2000);
}

init();
