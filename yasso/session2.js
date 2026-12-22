document.getElementById("btn1").addEventListener("click" , function(){
    document.getElementById("div1").style.display = "block"
    document.getElementById("div2").style.display = "none"
    document.getElementById("div3").style.display = "none"
    document.getElementById("div4").style.display = "none"


    document.getElementById("btn1").classList.add("active")
    document.getElementById("btn_all").classList.remove("active")
    document.getElementById("btn2").classList.remove("active")
    document.getElementById("btn3").classList.remove("active")
    document.getElementById("btn4").classList.remove("active")
})
    






document.getElementById("btn2").addEventListener("click" , function(){
    document.getElementById("div1").style.display = "none"
    document.getElementById("div2").style.display = "block"
    document.getElementById("div3").style.display = "none"
    document.getElementById("div4").style.display = "none"


    document.getElementById("btn1").classList.remove("active")
    document.getElementById("btn_all").classList.remove("active")
    document.getElementById("btn2").classList.add("active")
    document.getElementById("btn3").classList.remove("active")
    document.getElementById("btn4").classList.remove("active")
})
    







document.getElementById("btn3").addEventListener("click" , function(){
    document.getElementById("div1").style.display = "none"
    document.getElementById("div2").style.display = "none"
    document.getElementById("div3").style.display = "block"
    document.getElementById("div4").style.display = "none"


    document.getElementById("btn1").classList.remove("active")
    document.getElementById("btn_all").classList.remove("active")
    document.getElementById("btn2").classList.remove("active")
    document.getElementById("btn3").classList.add("active")
    document.getElementById("btn4").classList.remove("active")
})
    











document.getElementById("btn4").addEventListener("click" , function(){
    document.getElementById("div1").style.display = "none"
    document.getElementById("div2").style.display = "none"
    document.getElementById("div3").style.display = "none"
    document.getElementById("div4").style.display = "block"


    document.getElementById("btn1").classList.remove("active")
    document.getElementById("btn_all").classList.remove("active")
    document.getElementById("btn2").classList.remove("active")
    document.getElementById("btn3").classList.remove("active")
    document.getElementById("btn4").classList.add("active")
})
    


document.getElementById("btn_all").addEventListener("click" , function(){
    document.getElementById("div1").style.display = "block"
    document.getElementById("div2").style.display = "block"
    document.getElementById("div3").style.display = "block"
    document.getElementById("div4").style.display = "block"


    document.getElementById("btn1").classList.remove("active")
    document.getElementById("btn_all").classList.add("active")
    document.getElementById("btn2").classList.remove("active")
    document.getElementById("btn3").classList.remove("active")
    document.getElementById("btn4").classList.remove("active")
})
    
