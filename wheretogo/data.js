function citadel(){
    window.open("https://maps.app.goo.gl/5hAVZT89q1U6ykwYA")
} 

function  muizz(){
    window.open("https://maps.app.goo.gl/iuqUCvd1upSAcP2A8")
}

function downtown(){
    window.open("https://maps.app.goo.gl/gBB6jy67QqzxXjNH7")
}

function mmsha(){
    window.open("https://maps.app.goo.gl/FyHKyYoRrnUfnoa28")
}

function back(){
    window.open("../final main page/index.html")
}





// console.log("hello")

let nextdom = document.getElementById('next');
let prevdom = document.getElementById('prev');
let carsouldom = document.querySelector('.carousel');
let listitemdom = document.querySelector('.carousel .list');
let thumbnaildom = document.querySelector('.carousel .thumbnail');






 nextdom.onclick = function(){
     showSlider('next');
 }
 prevdom.onclick = function(){
    showSlider('prev')
 }
let timerunnning = 3000;
let runtimeout;

 function showSlider(type){
     let itemslider = document.querySelectorAll('.carousel .list .item');
     let itemthumbnail = document.querySelectorAll(' .carousel  .thumbnail  .item');

     if(type === 'next'){
         listitemdom.appendChild(itemslider[0]);
         thumbnaildom.appendChild(itemthumbnail[0]);
         carsouldom.classList.add("next");
     }else{
        positionlastitem = itemslider.length -1 ;
        listitemdom.prepend(itemslider[positionlastitem]);
        thumbnaildom.prepend(itemthumbnail[positionlastitem]);
        carsouldom.classList.add('prev');
     }
     clearTimeout(runtimeout);
     runtimeout = setTimeout(() =>{
        carsouldom.classList.remove('next');
        carsouldom.classList.remove('prev');
     },timerunnning)
 }





// let nextdom2 = document.getElementById('nextt');
// let prevdom2 = document.getElementById('prevv');
// let carsouldom2 = document.querySelector('.carousel 2');
// let listitemdom2 = document.querySelector('.carousel 2 .list 2');
// let thumbnaildom2 = document.querySelector('.carousel 2 .thumbnail 2');

//  nextdom2.onclick = function(){
//      showSlider2('nextt');
//  }
//  prevdom2.onclick = function(){
//     showSlider2('prevv')
//  }
// let timerunnning2 = 3000;
// let runtimeout2;

//  function showSlider2(type){
//      let itemslider2 = document.querySelectorAll('.carousel 2 .list 2 .item 2');
//      let itemthumbnail2 = document.querySelectorAll(' .carousel 2  .thumbnail 2  .item 2');

//      if(type === 'nextt'){
//          listitemdom2.appendChild(itemslider2[0]);
//          thumbnaildom2.appendChild(itemthumbnail2[0]);
//          carsouldom2.classList.add("nextt");
//      }else{
//         positionlastitem2 = itemslider2.length -1 ;
//         listitemdom2.prepend(itemslider2[positionlastitem2]);
//         thumbnaildom2.prepend(itemthumbnail2[positionlastitem2]);
//         carsouldom2.classList.add('prevv');
//      }
//      clearTimeout(runtimeout2);
//      runtimeout2 = setTimeout(() =>{
//         carsouldom2.classList.remove('nextt');
//         carsouldom2.classList.remove('prevv');
//      },timerunnning2)
//  }
