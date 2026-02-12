export const fetchData = (url) => {

};

export const getProducts = () => {
    const fetchallProducts = fetch('https://dummyjson.com/products')

    return fetchallProducts
        .then((response) => {
            if (!response.ok) {
                throw Error(`Fetch failed. ${response.status} ${response.statusText}`)
            }
            return response.json()

        })
        .then((jsonData) => {
            return { data: jsonData, error: null }
        })
        .catch((error) => {
            return { data: null, error: error.message }
        })
};

export const getProductById = (id) => {
    const fetchProductId = fetch(`https://dummyjson.com/products/${id}`)
    return fetchProductId
        .then((response) => {
            if (!response.ok) {
                throw Error(`Fetch failed. ${response.status} ${response.statusText}`)
            }
            return response.json()

        })
        .then((jsonData) => {
            return { data: jsonData, error: null }
        })
        .catch((error) => {
            return { data: null, error: error.message }
        })

};

export const searchProducts = async (query) => {
    try {

    }

};
