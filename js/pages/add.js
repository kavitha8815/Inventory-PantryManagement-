// pages/add-item.js
import { apiAddItem } from "../api/apiAddItem.js";

export default async function render() {
  const app = document.getElementById("app");

  app.innerHTML = `
    <h2>Add New Item</h2>
    <form id="add-item-form">
      <label>
        Item Name:
        <input type="text" id="item-name" required />
      </label>

      <label>
        Category:
        <select id="item-category" required>
          <option value="">Select category</option>
          <option value="electronics">Electronics</option>
          <option value="furniture">Furniture</option>
          <option value="kitchen">Kitchen</option>
          <option value="home">Home</option>
        </select>
      </label>

      <label>
        Stock Quantity:
        <input type="number" id="item-stock" min="0" required />
      </label>

      <button type="submit">Add Item</button>
    </form>

    <div id="success-message" style="margin-top: 1rem; display: none;" class="success">
      ✅ Item added successfully!
    </div>
  `;

  const form = document.getElementById("add-item-form");
  const successMessage = document.getElementById("success-message");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("item-name").value.trim();
    const category = document.getElementById("item-category").value;
    const stock = parseInt(document.getElementById("item-stock").value);

    const newItem = { name, category, stock };

    const { error, data } = await apiAddItem(newItem);
    if (error) {
      alert("Error adding item: " + error.message);
      return;
    }

    form.reset();
    successMessage.style.display = "block";
  });
}
