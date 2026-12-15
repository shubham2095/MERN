// const ipbar = document.getElementById("text")
// const ipbar = document.getElementById("display")

// ipbar.addEventListener("focus", () => {
//     console.log("Input tag focused");
// })

// ipbar.addEventListener("blur", () => {
//     console.log("Input blurred")
// })


// ipbar.addEventListener("input", () => {
//     console.dir(ipbar.value)
// })

// ipbar.addEventListener("input", () => {
//     display.innerText = ipbar.value
// })

// ipbar.addEventListener("change", () => {
//     console.dir(ipbar.value)
// })

// const form = document.getElementById("form")

// const username = document.getElementById("username")

// form.addEventListener("submit", (e) => {
//     e.preventDefault()
//     console.log(e);
// })


const sidebar = document.getElementById("sidebar")

sidebar.addEventListener("mouseenter", () => {
    sidebar.style.width = "15vw"
})

sidebar.addEventListener("mouseleave", () => {
    sidebar.style.width = "8vw"
})