const container = document.querySelector(".container");
const questionOne = document.querySelector(".question-1");
const questionTwo = document.querySelector(".question-2");
const questionThree = document.querySelector(".question-3");
const btnYes = document.querySelector(".btn-Yes");
const btnNo = document.querySelector(".btn-No")
let position = 0;
const imageOne = document.querySelector(".image-1");
const imageTwo = document.querySelector(".image-2");


btnNo.addEventListener("click", () => {
    position = position === 0 ? 150 : 0;
    btnNo.style.transform =
    `translate(${position}px)`

})

btnYes.addEventListener("click", (e) => {
    btnYes.classList.add("hide");
    btnNo.classList.add("hide");
    imageOne.classList.add("hide");
    imageTwo.classList.remove("hide");
    questionOne.classList.add("hide");
    questionTwo.classList.add("hide");
    questionThree.classList.remove("hide");

    });