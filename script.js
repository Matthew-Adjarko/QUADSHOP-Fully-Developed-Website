const product = [
    {
        id: 0,
        image: "images/b1.jpg",
        title: "Product 1",
        price: 19.99,
    },

    {
        id: 1,
        image: "images/b2.jpg",
        title: "Product 2",
        price: 29.99,
    }, 

    {
        id: 2,
        image: "images/b3.jpg",
        title: "Product 3",
        price: 39.99,
    },

    {
        id: 3,
        image: "images/b4.jpg",
        title: "Product 4",
        price: 49.99,
        
    }

];

const categories = [...new Set(product.map((item) => 
    {return item}))]
    let i = 0;

    document.getElementById('root').innerHTML = categories.map((item) => 
        {
            var {image, title, price} = item;
            return(
                `<div class='box'>
                    <div class='img-box'>
                        <img class='images' src=${image}></img>
                    </div>
                <div class='bottom'>
                    <p>${title}</p>
                    <h2>$ ${price}</h2>`+
                    "<button onclick='addtocart("+(i++)+")'>Add to cart</button>"+
                `</div>
                </div>`

            )
        }).join('')

var cart = [];

var cart = []
function addtocart(a){
    cart.push({...categories[a]});
    displaycart();
}

function delElement(a){
    cart.splice(a, 1);
    displaycart();
}

function displaycart(a){
    let j = 0, total=0;
    document.getElementById("count").innerHTML = cart.length;
    if(cart.length==0){
        document.getElementById("cartItem").innerHTML = "Your cart is empty";
    }

    else {
        document.getElementById("cartItem").innerHTML = cart.map((items) => 
            {
                var {image, title, price} = items;
                total = total + price;
                document.getElementById("total").innerHTML = "$ "+total;
                return(
                    `<div class='cart-item'>
                        <div class='row-img'>
                            <img class='rowing-img' src=${image}>
                        </div>
                        <p style='font-size:12px;'>${title}</p>
                        <h2 style='font-size: 15px;'>$ ${price}</h2>`+
                        "<i class='fa-solid fa-trash' onclick='delElement("+(j++)+")'></i></div>"
                );
            }).join('');

        }
}
