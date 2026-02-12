//How to import functions from files, dont forget the .js
import { getProducts, getProductById } from "./fetch-helpers.js";
import { renderProducts, enderProductDetails, renderProductDetails } from "./dom-helpers.js";
import { renderError } from "../../mod-4/fetch-dom-review-f25/src-solution/dom-helpers";

const productList = document.querySelector('#products-list')


getProducts().then((response) => {
    const errorElement = document.querySelector('#error-message')
    if (response.error) {
        errorElement.textContent = response.error
        return errorElement
    } else {
        errorElement.textContent = ''
        renderProducts(response.data.products)
    }

})
productList.addEventListener('click', (event) => {
    const li = event.target.closest('li')

    // Safety Check: If the user didn't click an LI, stop here
    if (!li) return
    const id = li.dataset.productId

    getProductById(id).then((response) => {
        if (response.error) {

        } else {

            renderProductDetails(response.data)
        }
    })
})


