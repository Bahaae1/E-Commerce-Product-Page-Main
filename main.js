
const cart = document.querySelector('.header .nav .right .icons .cart .cart-icon');
const box = document.querySelector('.header .cart-item');
const closeWindow = document.querySelector('.header .close-window');

cart.addEventListener('click', () => {
    box.classList.add('active');
});
closeWindow.addEventListener('click' , () =>{
    box.style.display = 'none'
})


const menu = document.querySelector('.header .nav .menu');
const links = document.querySelector('.header .nav .logo .links ul');
const closeNav = document.querySelector('.header .nav .logo .links ul li img');

menu.addEventListener('click', () => {
    links.style.display = 'flex';
});

closeNav.addEventListener('click', () => {
    links.style.display = 'none';
});



const plus = document.querySelector('.product .content-text .select .count .plus');
const minus = document.querySelector('.product .content-text .select .count .minus');
const zero = document.querySelector('.product .content-text .select .count .zero');

let num = 0;

plus.addEventListener('click', () => {
    num++;
    zero.value = num;
});

minus.addEventListener('click', () => {
    if (num > 0) {
        num--;
        zero.value = num;
    }
});


const addProduct = document.querySelector('.product .content-text .select .add');
const inp = document.querySelector('.header .nav .right .icons .cart input[type="text"]');
const empty = document.querySelector('.header .cart-item .empty');
const button = document.querySelector('.header .cart-item button');
const allItem = document.querySelector('.header .cart-item .content .all-item');

let totalCount = 0;

addProduct.addEventListener('click', () => {
    if (zero.value == 0) return;

    const priceProduct = 125;
    const quantity = Number(zero.value);

    totalCount += quantity;
    inp.value = totalCount ;

    box.style.display = 'block';
    empty.style.display = 'none';
    button.style.display = 'block';

    const divItem = document.createElement('div');
    divItem.classList.add('item');

    divItem.innerHTML = `
        <img class="product-img" src="./images/image-product-1-thumbnail.jpg">
        <div class="text">
            <p>Fall Limited Edition Sneakers</p>
            <div class="one">
                <span class="prise">$${priceProduct}.00</span>
                <span class="x">x</span>
                <span class="count">${quantity}</span>
                <span class="total">$${priceProduct * quantity}.00</span>
            </div>
        </div>
        <img class="delete-item" src="./images/icon-delete.svg">
    `;

    allItem.appendChild(divItem);

    const deleteBtn = divItem.querySelector('.delete-item');
    deleteBtn.addEventListener('click', () => {
        divItem.remove();
        totalCount = 0;
        inp.value = 0;
        if(allItem.innerHTML.trim()=== ''){
            empty.style.display = 'block';
            button.style.display = 'none';

        }
    });

    num = 0;
    zero.value = 0;
});



const bigImg1 = document.querySelectorAll('.product .content-img .big-img img');
const smallImg1 = document.querySelectorAll('.product .content-img .img-select img');
const sectionImg = document.querySelector('.transparent');

smallImg1.forEach((img, index) => {
    img.addEventListener('click', () => {
        smallImg1.forEach(i => i.classList.remove('active'));
        bigImg1.forEach(b => b.classList.remove('active'));

        img.classList.add('active');
        bigImg1[index].classList.add('active');
    });
});

bigImg1.forEach(img => {
    img.addEventListener('click', () => {
        sectionImg.style.display = 'block';
    });
});

const close = document.querySelector('.close');
close.addEventListener('click', () => {
    sectionImg.style.display = 'none';
});



const bigImgH2 = document.querySelectorAll('.transparent .content-img-two .big-img-2 img');
const smallImg2 = document.querySelectorAll('.transparent .content-img-two .img-select-2 img');

smallImg2.forEach((img, index) => {
    img.addEventListener('click', () => {
        smallImg2.forEach(i => i.classList.remove('active'));
        bigImgH2.forEach(b => b.classList.remove('active'));
        
        img.classList.add('active');
        bigImgH2[index].classList.add('active');
    });
});
