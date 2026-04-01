function randomColor() {
  let letters = "0123456789ABCDEF";
  let color = "#";

  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }

  return color;
}

function generate() {
  let palette = document.getElementById("palette");
  palette.innerHTML = "";

  for (let i = 0; i < 5; i++) {
    let div = document.createElement("div");
    let color = randomColor();

    div.className = "box";
    div.style.backgroundColor = color;
    div.innerText = color;

    palette.appendChild(div);
  }
}

generate();