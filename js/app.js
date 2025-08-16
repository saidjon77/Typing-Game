"use strict"
let select = document.querySelector(".select");
let text1 = document.querySelector(".text1");
let input1 = document.querySelector(".input1");
let time = document.querySelector(".vaqt");
let score = document.querySelector(".score");
let modal = document.querySelector(".modal");
let text3 = document.querySelector(".text3");
let loder = document.querySelector(".loder")
window.onload = () => {
  loder.style.display = "none"
}

const words = [
  "abreacted",
  "abreacting",
  "abreaction",
  "abreactions",
  "paltrier",
  "paltriest",
  "paltrily",
  "paltriness",
  "paltrinesses",
  "paltry",
  "paludal",
  "paludism",
  "shiv",
  "shiva",
  "shivah",
  "shivahs",
  "shivaree",
  "shivareed",
  "shivareeing",
];

let word;
let times = 10
let num = 0;
let selected = "Easy"

function randomWords() {
  let random = Math.floor(Math.random() * words.length)
  word = words[random]
  text1.textContent = word
}
randomWords()


input1.addEventListener('input', () => {
  let inputValue = input1.value
  console.log(inputValue);
  if (inputValue == word) {
    randomWords()
    input1.value = ""
    num++
    score.textContent = `Score:${num}`

    if (selected == "Easy") {
      times += 3
      time.innerHTML += ` + 10`
    }

    if (selected == "Medium") {
      times += 2
      time.innerHTML += ` + 8`
    }

    if (selected == "Hard") {
      times += 1
      time.innerHTML += ` + 5`
    }
  }
})
setInterval(() => {
  if (times > 0) {
    times--
    time.textContent = times
  } else {
    modal.classList.add('active')
    text3.textContent = `Your Score : ${num}`
  }
}, 1000);

select.addEventListener('change', () => {
  selected = select.value
})
