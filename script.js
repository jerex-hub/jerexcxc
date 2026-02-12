// Typing effect for the letter
const text = "Happy Anniversary Jaja, Thank you for the 1 year full of new experience and love with you. Thank you for the most wonderful year of my life. Every moment with you has been magical, and I am so thankful for the 1 year of love with you my baby Jaja. More OA and away with u baby. We're finally 1 year and still counting. I love you so much ❤️";
let i = 0;

function typeWriter() {
  if (i < text.length) {
    document.getElementById("letter").innerHTML += text.charAt(i);
    i++;
    setTimeout(typeWriter, 80);
  }
}

window.onload = typeWriter;
