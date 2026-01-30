// Elements
const enevelop = document.querySelector("enevelop-container");
const letter = document.querySelector("letter-container");          
const no8tn = document.querySelector("no-btn");
const yes8tn = document.querySelector(".btn[alt='yes']");

const title = document.getElementById("letter-title");
const catImg = document.getElementById("letter-cat");
const buttons = document.getElementById("letter-buttons");
const finalText = document.getElementById("final-text");

// click Enevelop

envelope.addEventListener("click", () => {
    envelop.style.display = "none";
    letter.style.display = "flex";

    setTimeout( () => {)
        document.querySelector(".letter-windwo").classListplay.add("open");
    },50);

});

//logic to make Yes btn to grow

let yesScale = 1;
yesBtn.style.position = "relative";
yesBtn.addEventListener("mouseover", () => {
    yesScale += 0.1;
    yesBtn.style.transform = `scale(${yesScale})`;
});