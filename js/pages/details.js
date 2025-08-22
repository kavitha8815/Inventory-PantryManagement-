import { apiGetItemDetails } from "../api/apiGetItemDetails.js";
import { apiDeleteItem } from "../api/apiDeleteItem.js";
import { apiUpdateItem } from "../api/apiUpdateItem.js";

function getHash() {
  const hash = window.location.hash.replace("#", "");
  return Number(hash);
}

function ErrorBanner(error) {
  return `<hgroup>
        <h2>Error Loading Product</h2>
        <p>${error.message}</p>
    </hgroup>`;
}

const lowStockThresold = 5;

function lowStockAnalysis(stock) {
  if (stock == 0) {
    return "out-of-stock";
  }
  if (stock < lowStockThresold) {
    return "low-stock";
  }
}
function ItemDetails(item) {
  return `<article>
    <header>
    <h2>${item.name}</h2></header>
    <p>Category: ${item.category}</p>
    <p>Stock: <span class=${lowStockAnalysis(item.stock)}id="stock-value">${
    item.stock
  }</span></p>

    <footer>
    <button id="restock-item">Restock</button>
    <button id="delete-item" class="secondary outline">Remove</button>
    </footer>
    
    </article>`;
}
function ItemDeleteSuccess() {
  return `<hgroup>
    <h2>Item Deleted</h2>
    <p>The Item has been successfully deleted.</p>
    <a href="/">Back to home</a>
    </hgroup>`;
}

async function deleteItem() {
  const id = getHash();
  const { error } = await apiDeleteItem(id);
  if (error) {
    app.innerHTML = ErrorBanner(error);
  } else {
    app.innerHTML = ItemDeleteSuccess();
  }
}

async function restockItem() {
  const app = document.getElementById("app");
  const id = getHash();
  const { error, data } = await apiGetItemDetails(id);
  if (error) {
    app.innerHTML = ErrorBanner(error);
    return;
  }

  const newStock = data.stock + 1;

  const { error: updateError, data: updateItem } = await apiUpdateItem(id, {
    stock: newStock,
  });
  if (updateError) {
    app.innerHTML = ErrorBanner(updateError);
    return;
  }
  const stockElement = document.getElementById("stock-value");
  stockElement.innerText = `Stock: ${updateItem.stock}`;

  if (stockElement.textContent > 0 && stockElement.textContent < 5) {
    stockElement.style.color = "yellow";
  }
  if (stockElement.textContent > 4) {
    stockElement.style.color = "white";
  }

  // if(stockElement.textContent == 0){
  //   stockElement.style.color = "red";
  // }
}

function attachButtonHandlers() {
  const removeElement = document.getElementById("delete-item");
  const restockBtnElement = document.getElementById("restock-item");

  removeElement.addEventListener("click", deleteItem);
  restockBtnElement.addEventListener("click", restockItem);
}
export default async function render() {
  const app = document.getElementById("app");
  const id = getHash();
  const { error, data } = await apiGetItemDetails(id);

  if (error) {
    app.innerHTML = ErrorBanner(error);
    return;
  }

  document.getElementById("app").innerHTML = ItemDeleteSuccess();

  app.innerHTML = ItemDetails(data);
  attachButtonHandlers();
}
