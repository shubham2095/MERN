const darkmodebtn = document.getElementById("dm")
const lightmodebtn = document.getElementById("lm")
const heading = document.getElementById("content")


const existingTheme = localStorage.getItem("theme")

if(existingTheme == "dark"){
    document.body.style.backgroundColor = "black"
    heading.style.color = "white"
}


darkmodebtn.addEventListener("click", () => {
    document.body.style.backgroundColor = "black"
    heading.style.color = "white"
    localStorage.setItem("theme", "dark")
})

lightmodebtn.addEventListener("click", () => {
    document.body.style.backgroundColor = "white"
    heading.style.color = "black"
    localStorage.setItem("theme", "light")
})
