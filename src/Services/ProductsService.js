import axios from "axios"

export async function fetchAllProducts(){
    const products = await axios.get("http://localhost:8080/api/products")
    .then((res)=>res.data)
    .then((dat)=>dat)
    .catch(error => console.log(error));

    return products;
};

export async function addProduct(product){
    console.log(product);
    const productId = await axios.post("http://localhost:8080/products",JSON.stringify(product))
    .then((res)=>res.data)
    .then((dat)=>dat)
    .catch(error => console.log(error));

    return productId;
};