const parent = document.getElementById("cont")

parent.addEventListener("click", (event) => {
    console.log(event);

    if(event.target.nodeName == "MAIN") {
        return
    }

    alert(event.target.innerText + "added to the cart")
})