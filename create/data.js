let openshopping = document.querySelector('.shopping');
let closeshopping = document.querySelector('.closeshopping');
let list = document.querySelector('.list');
let listcard = document. querySelector(".listcard");
let body = document.querySelector('body');
let total = document.querySelector('.total');
let quantity = document. querySelector('.quantity')      /*i add . */ 

openshopping.addEventListener('click', ()=>{
    body.classList.add('active');
})

closeshopping.addEventListener('click', ()=> {
    body.classList.remove('active');
})

let product = [
    {
        id:1,
       name: 'egyption musuem ',
       imgage: '../img2.avif',
       price: 500,
    },
    {
        id:2,
       name: 'Africa park',
       imgage: '../img6.jfif',
       price: 1000,
    },
    {
        id:3,
       name: 'luxor & Aswan',
       imgage: '../luxor2.jfif',
       price: 500,
    },

    {
        id:4,
       name: 'grand musuem of egypt',
       imgage: '../grand msue.jfif',
       price: 750,
    },
    {
        id:5,
       name: 'Alexandria',
       imgage:'../alex2.jfif',
       price: 500,
    },
    {
        id:6,
       name: 'siwa',
       imgage: '../siwa.jfif',
       price: 1500,
    
    },
    {
        id:6,
       name: 'saint katrin ',
       imgage: '../sant catrin.jfif',
       price: 2000,
    },
    {
        id:7,
       name: 'Marsa Alam ',
       imgage: '../marsa alam.jfif',
       price: 1500,
    },
    {
        id:8,
       name: 'marsa matroh ',
       imgage: '../marsa matroh.jfif',
       price: 3000,
    },
    {
        id:9,
       name: 'fayoom',
       imgage: '../fayoom trip.jfif',
       price: 2000,
    },
    {
        id:10,
       name: 'new valley',
       imgage: '../new vally.jpg',
       price: 2000,
    },

    {
        id:6,
       name: 'pyramids ',
       imgage: '../pyramids.jfif',
       price: 2000,
    },
];
 
let listCard = [];

function initApp(){ 
    product. forEach((value, key)=>{
        let newDiv= document.createElement('div');
        newDiv.classList.add('item');
        newDiv.innerHTML= `
        <img src="imgage/${value.imgage}"/ class="js_img">
        <div  class="title">${value.name}</div>
        <div class="price">${value.price.toLocaleString()}</div>
        <button onclick="addToCart(${key})"> ADD TO CART </button>
              `;
        list.appendChild(newDiv);
    })
}
initApp();
function addToCart(key){
    if(listCard[key] == null){
        listCard[key] = product [key];
        listCard[key].quantity = 1;
    }
    reloadcart();
}

function reloadcart(){
    listcard.innerHTML ='';
    let count =0;
    let totalprice=0;
        listCard.forEach((value,key)=>{
            totalprice =totalprice + value.price;
            count = count + value .quantity;
            
            if(value != null){
                let newDiv =document.createElement('li');
                newDiv.innerHTML=`
                <div><img src="imgage/${value.imgage}"/></div>
                <div> ${value.name}</div>
                <div>${value.price.toLocaleString()}</div>
                <div>${value.quantity}</div>
                <div>
                    <button onclick="changequantity(${key} , ${value.quantity -1})"> -</button>
                    <div class="count">${value.quantity}</div>
                    <button onclick="changequantity(${key} , ${value.quantity +1})"> +</button>
                </div>
                `;
                listcard.appendChild(newDiv)
            }

        })
        total.innerText =totalprice.toLocaleString();
        quantity.innerText=count;
}

function changequantity(key , quantity){
    if( quantity==0){
        delete listCard[key];
    }else{
        listCard[key].quantity=quantity;
        listCard[key].price = quantity * product[key].price;
    }
    reloadcart();
}




