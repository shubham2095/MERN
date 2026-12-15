const text = document.getElementById("text")
const list = document.getElementById("list")
const btn = document.getElementById("btn")
const delbtn = document.getElementById("del")
const box = document.getElementById("box")

 btn.addEventListener("click", () => {
    if(!text.value) {
        alert("please enter text")
        return
    }

    // list.innerHTML = list.innerHTML + "<li>${text.value}</li>"
    const listitem = document.createElement("li")

    listitem.addEventListener("click" , () => {
        listitem.remove()
    })

    listitem.innerText = text.value
    list.append(listitem)

    text.value = ""
 })

delbtn.addEventListener("click", () => {
    box.remove()
})


