const API = "https://api.escuelajs.co/api/v1/products";

let products = [];
let filtered = [];
let page = 1;
let pageSize = 10;
let sortField = "";
let sortAsc = true;

// Load data
fetch(API)
  .then(res => res.json())
  .then(data => {
    products = data;
    filtered = [...products];
    render();
  });

// Render table
function render() {
  const start = (page - 1) * pageSize;
  const data = filtered.slice(start, start + pageSize);
  const tbody = document.getElementById("tableBody");
  tbody.innerHTML = "";

  data.forEach(p => {
    tbody.innerHTML += `
      <tr title="${p.description}" onclick="openDetail(${p.id})">
        <td>${p.id}</td>
        <td>${p.title}</td>
        <td>$${p.price}</td>
        <td>${p.category?.name}</td>
        <td><img src="${p.images[0]}" width="50"/></td>
      </tr>
    `;
  });

  renderPagination();
}

// Pagination
function renderPagination() {
  const total = Math.ceil(filtered.length / pageSize);
  const ul = document.getElementById("pagination");
  ul.innerHTML = "";
  for (let i = 1; i <= total; i++) {
    ul.innerHTML += `
      <li class="page-item ${i === page ? 'active' : ''}">
        <a class="page-link" onclick="page=${i};render()">${i}</a>
      </li>
    `;
  }
}

// Search
document.getElementById("searchInput").oninput = e => {
  const key = e.target.value.toLowerCase();
  filtered = products.filter(p => p.title.toLowerCase().includes(key));
  page = 1;
  render();
};

// Page size
document.getElementById("pageSize").onchange = e => {
  pageSize = +e.target.value;
  page = 1;
  render();
};

// Sort
function sortBy(field) {
  sortAsc = sortField === field ? !sortAsc : true;
  sortField = field;
  filtered.sort((a, b) =>
    sortAsc ? a[field] > b[field] ? 1 : -1 : a[field] < b[field] ? 1 : -1
  );
  render();
}

// Export CSV
function exportCSV() {
  let csv = "id,title,price,category\n";
  filtered.slice((page - 1) * pageSize, page * pageSize)
    .forEach(p => {
      csv += `${p.id},"${p.title}",${p.price},"${p.category?.name}"\n`;
    });
  const blob = new Blob([csv]);
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "products.csv";
  a.click();
}

// Detail modal
function openDetail(id) {
  const p = products.find(x => x.id === id);
  detailId.value = p.id;
  detailTitle.value = p.title;
  detailPrice.value = p.price;
  detailDesc.value = p.description;
  new bootstrap.Modal(detailModal).show();
}

// Update
function updateProduct() {
  fetch(`${API}/${detailId.value}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title: detailTitle.value,
      price: +detailPrice.value,
      description: detailDesc.value
    })
  }).then(() => alert("Updated (Fake API)"));
}

// Create
function createProduct() {
  fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title: newTitle.value,
      price: +newPrice.value,
      description: newDesc.value,
      images: [newImage.value],
      categoryId: +newCategory.value
    })
  }).then(() => alert("Created (Fake API)"));
}
