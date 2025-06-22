const profileImage = document.getElementById("profileImage");
const imageSection = document.getElementById("imageSection");
const terminalSection = document.getElementById("terminalDiv")
const bioParagraph = document.getElementById("bioParagraph");

profileImage.addEventListener("click", () => {
  terminalSection.style.display = "none";
  bioParagraph.style.display = "block";
});

bioParagraph.addEventListener("click", () => {
  terminalSection.style.display = "flex";
  bioParagraph.style.display = "none";
});

document.getElementById("github-btn").onclick = function () {
    window.open('https://github.com/zeusenpai', '_blank');
};

document.getElementById("linkedin-btn").onclick = function () {
    window.open('https://www.linkedin.com/in/abhiramvs404/', '_blank');
};

document.getElementById("instagram-btn").onclick = function () {
    window.open('https://www.instagram.com/a.b.i999', '_blank');
};