export const renderProducts = (products) => {

    // Selects an element(line 4) then clears it(line 5)
    const newList = document.querySelector('#products-list')
    newList.innerHTML = ''

    //Selects an element(line 8) then sets its value(line 9)
    const productCount = document.querySelector('#product-count')
    productCount.textContent = products.length
    products.forEach((product) => {

        // Creates new elements and sets their values.
        const listItem = document.createElement('li')
        listItem.dataset.productId = product.id

        const newImg = document.createElement('img')
        newImg.src = product.thumbnail
        newImg.alt = product.title

        const productTitle = document.createElement('h3')
        productTitle.textContent = product.title

        const price = document.createElement('p')
        price.textContent = `$${product.price}`

        productTitle.textContent = product.title
        listItem.append(newImg, productTitle, price)
        newList.append(listItem)
    })



};


export const renderProductDetails = (product) => {
    const productDetails = document.querySelector('#product-details')
    productDetails.classList.remove('hidden')
    document.querySelector('#product-title').textContent = product.title;
    document.querySelector('#product-price').textContent = product.price;
    document.querySelector('#product-thumbnail').src = product.thumbnail
    document.querySelector('#product-thumbnail').alt = product.title
    document.querySelector('#product-rating').textContent = product.rating
    document.querySelector('#product-description').textContent = product.description

};
