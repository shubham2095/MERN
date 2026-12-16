const parent = document.getElementById("parent")
const middle = document.getElementById("middle")
const child = document.getElementById("child")

parent.addEventListener("click", (e) => {
    e.stopPropagation()
    console.log("parent clicked")
})

middle.addEventListener("click", (e) => {
    e.stopPropagation()
    console.log("middle clicked")
})

child.addEventListener("click", (e) => {
    e.stopPropagation()
    console.log("child clicked")
})