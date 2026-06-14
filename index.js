let grandTotal = 0;

function addItem(){

  const product = document.getElementById("product").value;
  const price = document.getElementById("price").value;
  const quantity = document.getElementById("quantity").value;

  if(product === "" || price === "" || quantity === ""){
    alert("Please fill all fields");
    return;
  }

  const total = price * quantity;

  grandTotal += total;

  const billBody = document.getElementById("billBody");

  const row = `
    <tr>
      <td>${product}</td>
      <td>₹${price}</td>
      <td>${quantity}</td>
      <td>₹${total}</td>
    </tr>
  `;

  billBody.innerHTML += row;

  document.getElementById("grandTotal").innerText =
    "Grand Total: ₹" + grandTotal;

  document.getElementById("product").value = "";
  document.getElementById("price").value = "";
  document.getElementById("quantity").value = "";
}