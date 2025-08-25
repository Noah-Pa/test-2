// words luân phiên
const words = ["Designer", "Illustrator"];
const roleEl = document.getElementById("role");
const cursorEl = document.getElementById("cursor");

// tốc độ & thời gian
const TYPE_MS = 85;
const DELETE_MS = 55;
const HOLD_WORD_MS = 700;
const THINK_BLINKS = 3;

let w = 0;      // index word
let i = 0;      // index char
let mode = "type"; // "type" | "delete" | "think"

// tiền tố đứng sau chữ "a"
function prefixFor(word) {
  return word.toLowerCase().startsWith("i") ? "n " : " ";
}

const sleep = (ms) => new Promise(r => setTimeout(r, ms));

async function loop(){
  const word = words[w];

  if (mode === "type") {
    cursorEl.classList.add("solid");

    // chèn tiền tố đầu vòng gõ
    if (i === 0 && !roleEl.dataset.prefixed) {
      roleEl.textContent = prefixFor(word);
      roleEl.dataset.prefixed = "1";
    }

    if (i < word.length) {
      roleEl.textContent += word[i++];
      await sleep(TYPE_MS);
      return loop();
    }

    if (!roleEl.textContent.endsWith("...")) {
      roleEl.textContent += "...";
      await sleep(300);
      return loop();
    }

    await sleep(HOLD_WORD_MS);
    mode = "delete";
    return loop();
  }

  if (mode === "delete") {
    cursorEl.classList.add("solid");

    if (roleEl.textContent.length) {
      roleEl.textContent = roleEl.textContent.slice(0, -1);
      await sleep(DELETE_MS);
      return loop();
    }

    delete roleEl.dataset.prefixed;

    mode = "think";
    cursorEl.classList.remove("solid");
    for (let k = 0; k < THINK_BLINKS; k++) {
      cursorEl.classList.add("hidden"); await sleep(220);
      cursorEl.classList.remove("hidden"); await sleep(220);
    }

    w = (w + 1) % words.length;
    i = 0;
    mode = "type";
    return loop();
  }
}

loop();
