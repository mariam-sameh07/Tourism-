window.localStorage.setItem("color" , "black")
window.localStorage.setItem("color2" , "yellow")
window.localStorage.setItem("color3" , "blue")


document.getElementById("black").addEventListener("click" , function(){
    document.getElementById("body").style.background = window.localStorage.getItem("color")
})

document.getElementById("yellow").addEventListener("click" , function(){
    document.getElementById("body").style.background = window.localStorage.getItem("color2")
})

document.getElementById("blue").addEventListener("click" , function(){
    document.getElementById("body").style.background = window.localStorage.getItem("color3")
})