// Sincronizar las letras con la canción
var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

// Array de objetos que contiene cada línea y su tiempo de aparición en segundos
var lyricsData = [

  { text: "y floreció", time: 2 },
  { text: "Y en mi alma siempre supe que eras", time: 4 },
  { text: "Tu mi gran amor", time: 7 },
  { text: "Mi compañera", time: 10 },
  { text: "Mi adoración", time: 13 },
  { text: "Mi gran amor", time: 16 },
  { text: "Mi mejor amiga", time: 18 },
  { text: "Mi ensoñación", time: 21 },
  { text: "Transparente y bella", time: 24 },
  { text: "Pura como el Sol", time: 27},
  { text: "Eres real", time: 29 },
  { text: "Y el espíritu más dulce que hay", time: 32 },
  { text: "Bella pura como el Sol", time: 38 },
  { text: "Eres real", time: 40 },
  { text: "Y el espíritu más dulce que existe", time: 43 },
  { text: "Recuerdo el nervio que me dio", time: 57 },
  { text: "En la boutique ", time: 101},
  { text: "Cuando te escondiste en el vestidor", time: 104 },
  { text: "El primer beso que nos dimos en la calle Broadway", time: 114 },
  { text: "Tu mi gran amor", time: 118 },
  { text: "Mi compañera", time: 122 },
  { text: "Mi adoración", time: 125 },
  { text: "Mi gran amor", time: 128 },
  { text: "Mi mejor amiga", time: 131 },
  { text: "Mi ensoñación", time: 134 },
 
  { text: "Love.", time: 140 },
];

// Animar las letras
function updateLyrics() {
  var time = Math.floor(audio.currentTime);
  var currentLine = lyricsData.find(
    (line) => time >= line.time && time < line.time + 6
  );

  if (currentLine) {
    // Calcula la opacidad basada en el tiempo en la línea actual
    var fadeInDuration = 0.1; // Duración del efecto de aparición en segundos
    var opacity = Math.min(1, (time - currentLine.time) / fadeInDuration);

    // Aplica el efecto de aparición
    lyrics.style.opacity = opacity;
    lyrics.innerHTML = currentLine.text;
  } else {
    // Restablece la opacidad y el contenido si no hay una línea actual
    lyrics.style.opacity = 0;
    lyrics.innerHTML = "";
  }
}

setInterval(updateLyrics, 1000);

//funcion titulo
// Función para ocultar el título después de 216 segundos
function ocultarTitulo() {
  var titulo = document.querySelector(".titulo");
  titulo.style.animation =
    "fadeOut 3s ease-in-out forwards"; /* Duración y función de temporización de la desaparición */
  setTimeout(function () {
    titulo.style.display = "none";
  }, 3000); // Espera 3 segundos antes de ocultar completamente
}

// Llama a la función después de 216 segundos (216,000 milisegundos)
setTimeout(ocultarTitulo, 216000);