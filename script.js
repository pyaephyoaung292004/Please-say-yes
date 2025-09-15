const yesBtn = document.getElementById ("yes");
const noBtn = document.getElementById ("no");
const answer = document.getElementById ("answer");
const img = document.getElementById ("valentineImg");
let scale = 1;
yesBtn.addEventListener("click", () => {
    answer.textContent = "Yay! I'm so happy!";
    img.src = "5.jpg";
    img.style.display = "block";
    yesBtn.style.transform = "scale(1)";
});

noBtn.addEventListener("click", () => {
    answer.textContent = "ohhhhhh";
    img.src = "1.jpg";
    img.src = "2.jpg";
    img.src = "3.jpg";
    img.src = "4.jpg";
    img.style.display = "block";
    scale += 0.3;
    yesBtn.style.transform = `scale(${scale})`;
});

setTimeout(() => {
    let welcome = document.getElementById("welcome");
    welcome.style.animation = "fadeOut 2s forwards";
    setTimeout(() => {
        welcome.style.display = "none";
        let content = document.getElementById("content");
        content.style.display = "block";
        content.style.animation = "fadeIn 2s forwards";
    }, 2000);
}, 3000);