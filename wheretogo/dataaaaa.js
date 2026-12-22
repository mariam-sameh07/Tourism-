
let nextdom2 = document.getElementById('next');
let prevdom2 = document.getElementById('prev');
let carsouldom2 = document.querySelector('.carousel2');
let listitemdom2 = document.querySelector('.carousel2 .list');
let thumbnaildom2 = document.querySelector('.carousel2 .thumbnail');

 nextdom2.onclick = function(){
     showSlider('next');
 }

 prevdom2.onclick =function(){
    showSlider('prev');
 }


let timerunnning2 = 3000;
// automatic

let runtimeout2;

 function showSlider(type){
     let itemslider2 = document.querySelectorAll('.carousel2 .list .item');
     let itemthumbnail2 = document.querySelectorAll(' .carousel2  .thumbnail  .item');

     if(type === 'next'){
         listitemdom2.appendChild(itemslider2[0]);
         thumbnaildom2.appendChild(itemthumbnail2[0]);
         carsouldom2.classList.add("next");
     }else{
        positionlastitem = itemslider2.length -1;
        listitemdom2
    .prepend(itemslider2[positionlastitem]);
        thumbnaildom2
    .prepend(itemthumbnail2[positionlastitem]);
        carsouldom2.classList.add('prev')
     }

     clearTimeout(runtimeout2);
     runtimeout2 = setTimeout(() =>{
        carsouldom2.classList.remove('next');
        carsouldom2.classList.remove('prev');
     },timerunnning2)
 }







