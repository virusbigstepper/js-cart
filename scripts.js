document.addEventListener('DOMContentLoaded', ()=>{
    const products = [
            {id : 1, name: "Product 1", price : 29.99},
            {id : 2, name: "Product 2", price : 39.99},
            {id : 3, name: "Product 3", price : 19.99},
    ]
    const cart = []
    const savedCart = localStorage.getItem("cart")
    if (savedCart){
        cart.push(...JSON.parse(savedCart))
    }

    const productlist = document.getElementById("product-list")
    const cartItems = document.getElementById("cart-items")
    const emptyCartMessage = document.getElementById("empty-cart")
    const cartTotal = document.getElementById("cart-total")
    const totalPriceDisplay = document.getElementById("total-price")
    const checkoutButton = document.getElementById("checkout-btn")

    for(const product of products){
        const productDiv = document.createElement("div")
        productDiv.classList.add("product")
        productDiv.innerHTML = `
        <span>
            ${product.name} - $${product.price.toFixed(2)}
        </span>
        <button data-id="${product.id}">Add to Cart</button>
        `
        productlist.appendChild(productDiv)
    }

    productlist.addEventListener('click', (e)=>{
        if(e.target.tagName === 'BUTTON'){
            const productId = parseInt(e.target.getAttribute("data-id"))
            const product = products.find(p=>p.id === productId)
            addToCart(product)
        }
    })

    function addToCart(product){
        cart.push(product)
        saveCartToStorage()
        renderCart()
    }
    function removeFromCart(matchItem){
        const idx = cart.findIndex(c=>c.id === matchItem.id)
        if(idx !== -1){
            cart.splice(idx,1)
        }
        saveCartToStorage()
        renderCart()
    }
    function renderCart(){
        cartItems.innerText=""
        let totalPrice = 0
        if(cart.length>0){
            emptyCartMessage.classList.add('hidden')
            cartTotal.classList.remove('hidden')
            for(let i = 0; i<cart.length; i++){
                totalPrice += cart[i].price
                const inCart = document.createElement("div")
                // inCart.classList.add("product")
                inCart.innerHTML = `
                <span>${cart[i].name} - $${cart[i].price}</span>
                <button data-remove-id="${cart[i].id}">Remove</button>
                `
                cartItems.appendChild(inCart)
                changePriceOnAddition(totalPrice)
            }
        }else{
        totalPriceDisplay.textContent = `$ 0.00`
        emptyCartMessage.classList.remove('hidden')
        }
    }
    cartItems.addEventListener('click', (c)=>{
        if(c.target.tagName === 'BUTTON'){
            const removeItem = c.target.getAttribute("data-remove-id")
            const matchItem = products.find(p=>p.id == removeItem)
            removeFromCart(matchItem)
        }
    })
    function changePriceOnAddition(totalPrice){
        totalPriceDisplay.textContent = `${totalPrice.toFixed(2)}`
    }

    checkoutButton.addEventListener('click', ()=>{
        cart.length = 0
        localStorage.removeItem("cart")
        alert("Checout Successful")
        renderCart()
    })
    function saveCartToStorage(){
        localStorage.setItem("cart", JSON.stringify(cart))
    }
    renderCart()
})