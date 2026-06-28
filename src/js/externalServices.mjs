import { getLocalStorage } from "./utils.mjs";

const baseURL = import.meta.env.VITE_SERVER_URL
const categoryRequests = new Map();
const productRequests = new Map();

function convertToJson(res) {
  if (res.ok) {
    return res.json();
  } else {
    throw {name: 'servicesError', message: res.json()};
  }
}

export function getProductsByCategory(category = "tents") {
  if (!categoryRequests.has(category)) {
    const request = fetch(baseURL + `/products/search/${category}`)
      .then((response) => convertToJson(response))
      .then((data) => data.Result)
      .catch((error) => {
        categoryRequests.delete(category);
        throw error;
      });

    categoryRequests.set(category, request);
  }

  return categoryRequests.get(category);
}

export async function findProductById(id) {
  if (!productRequests.has(id)) {
    const request = fetch(baseURL + `/product/${id}`)
      .then((response) => convertToJson(response))
      .then((data) => data.Result)
      .catch((error) => {
        productRequests.delete(id);
        throw error;
      });

    productRequests.set(id, request);
  }

  return productRequests.get(id);
}

export async function checkout(payload){
  const options = {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  }
  return await fetch(baseURL + '/checkout', options).then(convertToJson);
}

export async function loginRequest(creds){
  const options = {
    method: 'POST',
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(creds)
  }
  return await fetch(baseURL + '/login', options).then(convertToJson);
}

export async function ordersRequest(){
  const token = getLocalStorage('so-token')
  console.log(token)
  const options = {
    method: "GET",
    headers: {
      "Authorization": `Bearer ${token.accessToken}`
    }
  }
  const data = await fetch(baseURL + '/orders/', options).then(convertToJson);
  console.log(data)
  return data
}
