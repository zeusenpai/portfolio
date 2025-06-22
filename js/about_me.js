const profileImage = document.getElementById("profileImage");
const winTitle = document.getElementById("wintitle");
const terminalSection = document.getElementById("terminalDiv");
const bioParagraph = document.getElementById("bioParagraph");
const resume = document.getElementById("resume");

profileImage.addEventListener("click", () => {
  winTitle.style.display="none";
  terminalSection.style.display = "none";
  bioParagraph.style.display = "block";
  resume.style.display = "flex";
});

bioParagraph.addEventListener("click", () => {
  winTitle.style.display="flex";
  terminalSection.style.display = "flex";
  bioParagraph.style.display = "none";
  resume.style.display = "none";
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
