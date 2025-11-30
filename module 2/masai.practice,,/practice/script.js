let books = [];
const defaultImage = "https://m.media-amazon.com/images/I/71ZB18P3inL._SY522_.jpg";

window.onload = function () {
  document.getElementById("addBook").addEventListener("click", addBook);
  document.getElementById("sortAZ").addEventListener("click", sortAZ);
  document.getElementById("sortZA").addEventListener("click", sortZA);
  document.getElementById("filterCategory").addEventListener("change", filterBooks);
};

function addBook() {
  const title = document.getElementById("title").value.trim();
  const author = document.getElementById("author").value.trim();
  const category = document.getElementById("category").value;

  if (!title || !author) {
    alert("Please fill all fields");
    return;
  }

  // Automatically assign default image
  books.push({ title, author, category, image: defaultImage });

  // Clear inputs
  document.getElementById("title").value = "";
  document.getElementById("author").value = "";

  renderBooks();
}

function renderBooks(filter = "All") {
  const bookList = document.getElementById("bookList");
  bookList.innerHTML = "";

  let filteredBooks = books;
  if (filter !== "All") {
    filteredBooks = books.filter(book => book.category === filter);
  }

  filteredBooks.forEach((book, index) => {
    const div = document.createElement("div");
    div.className = "card";

    div.innerHTML = `
      <img src="${book.image}" class="bookImg">
      <h3>${book.title}</h3>
      <p><strong>Author:</strong> ${book.author}</p>
      <p><strong>Category:</strong> ${book.category}</p>
      <button class="deleteBtn" onclick="deleteBook(${index})">Delete</button>
    `;

    bookList.appendChild(div);
  });
}

function deleteBook(index) {
  books.splice(index, 1);
  renderBooks();
}

function sortAZ() {
  books.sort((a, b) => a.title.localeCompare(b.title));
  renderBooks();
}

function sortZA() {
  books.sort((a, b) => b.title.localeCompare(a.title));
  renderBooks();
}

function filterBooks() {
  renderBooks(this.value);
}
