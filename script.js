const likeButton = document.getElementById("likeButton");
const likeCount = document.getElementById("likeCount");
let likes = 0;

likeButton.addEventListener("click", function () {
    likes++;
    const label = likes === 1 ? "like" : "likes";
    likeCount.textContent = likes + " " + label;
});
