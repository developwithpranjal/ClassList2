// const accordion = document.querySelectorAll(".accordion");
const button = document.querySelectorAll(".accordion a");
const content = document.querySelectorAll(".accordion .para");
// const para = document.querySelectorAll(".para");

for (let i = 0; i < button.length; i++) {
  button[i].addEventListener("click", function (e) {
    e.preventDefault();

    //Saare para ko band kar do
    for (let j = 0; j < content.length; j++) {
      content[j].classList.remove("active");
    }

    if (button[i].children[0].classList.contains("fa-plus")) {
      button[i].children[0].classList.remove("fa-plus");
      button[i].children[0].classList.add("fa-minus");
    } else {
      button[i].children[0].classList.add("fa-plus");
      button[i].children[0].classList.remove("fa-minus");
    }

    if (button[i].children[0].classList.contains("fa-minus")) {
      content[i].classList.add("active");
    } else {
      content[i].classList.remove("active");
    }

    // for (let j = 0; j < content.length; j++) {
    //   content[j].classList.toggle("para");
    // }
    // button[i].classList.toggle("active");
  });
}
