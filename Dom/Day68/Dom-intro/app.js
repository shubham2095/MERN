console.dir(window);
console.dir(document)


// const head1 = document.getElementById("heading1")
// console.dir(head1);

// const head2 = document.getElementsByClassName("heading2")
// console.log(head2);

// const allheading = document.getElementsByTagName("h1")
// console.log(allheading);

// const qs1 = document.querySelector("#heading1")
// console.log(qs1);

// const qs2 = document.querySelector(".heading2")
// console.log(qs2);

// const qs3 = document.querySelector("h1")
// console.log(qs3);

// const qs4 = document.querySelectorAll("#heading1")
// console.log(qs4);

// const box = document.getElementById("box")

// box.innerHTML = "This text is written in JS"
// box.innerText = "Sample Text"
// box.textContent = "Sample 2"

// console.log(box.innerText);
// console.log(box.innerHTML);
// console.log(box.textContent);

// const box1 = document.getElementById("box1")

// box1.innerText = "<li>Apple</li>"
// box1.textContent = "<li>Apple</li>"
// box1.innerHTML = "<li>Apple</li>"


// const b = document.getElementById("box")

// b.style.backgroundColor = "pink"
// b.style.border = "2px solid green"

// const bID = b.getAttribute("id")
// console.log(bID);

// b.setAttribute("class", "dabba")
// b.setAttribute("style", "background-color:red; color:white")

const box= document.getElementById("box")

const pTag = document.createElement("p")
pTag.innerText = "Hello from JS"

box.appendChild(pTag)

