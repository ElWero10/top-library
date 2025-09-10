const container = document.querySelector(".container");
const newBookBtn = document.querySelector("button");
const showLibraryBtn = document.querySelector(".show");
const clearBtn = document.querySelector(".clear");

const getInfo = document.querySelector(".get-info");
const bookTitle = document.querySelector("#book-title");
const bookAuthor = document.querySelector("#book-author");
const bookPages = document.querySelector("#page-count");
const bookRead = document.querySelector("#read-status");
const addBookBtn = document.querySelector("#submit-btn");
const closeModalBtn = document.querySelector("#close-modal-btn")

let myLibrary = [
    {
        title: "Harry Potter",
        author: "JK Rowling",
        pages: "300",
        read: false,
        id: crypto.randomUUID()
    },
    {
        title: "Lord of the Rings",
        author: "J.R.R Tolkien",
        pages: "600",
        read: true,
        id: crypto.randomUUID()
    }
];

//Swap from object factory to class

class Book {
    constructor(title, author, pages, read) {
        this.title = title;
        this.author = author;
        this.pages = pages;
        this.read = read;
    }
}

// function Book(title, author, pages, read) {
//     this.title = title,
//     this.author = author,
//     this.pages = pages
//     this.read = read
// }

function addBookToLibrary(title, author, pages, read) {
    const book = new Book(title, author, pages, read);
    book.id = crypto.randomUUID();
    myLibrary.push(book);
    displayLibrary(myLibrary);
}

function displayLibrary(library) {
    container.innerHTML = "";
    
    for(let i = 0; i < library.length; i++) {
        const book = library[i];
        const card = document.createElement("div");
        card.classList.add("card")

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.classList.add("deleteBtn");
        deleteBtn.setAttribute("data-id", book.id);

        const toggleStatusBtn = document.createElement("button");
        toggleStatusBtn.classList.add("toggleStatusBtn");

        if(book.read) {
            toggleStatusBtn.textContent = "Read";
            toggleStatusBtn.style.backgroundColor = "green";
        } else {
            toggleStatusBtn.textContent= "Not Read";
        }

        card.textContent = `
        ${book.title}
        by ${book.author}
        is ${book.pages} pages long.`;

        card.appendChild(toggleStatusBtn);
        card.appendChild(deleteBtn);
        container.appendChild(card);
    }
}


function addDeleteListeners() {
    container.addEventListener("click", (e) => {
        if(e.target.classList.contains("deleteBtn")) {
            const bookId = e.target.getAttribute("data-id");
            myLibrary = myLibrary.filter(book => book.id !== bookId);
            displayLibrary(myLibrary);
        }
    })
}

function addToggleEventListeners() {
    container.addEventListener("click", (e) => {
        if(e.target.classList.contains("toggleStatusBtn")) {
            e.target.style.backgroundColor = "green";
            e.target.textContent = "Read";
        }
    })
}

newBookBtn.addEventListener("click", () => {
    getInfo.showModal();
    bookTitle.value = "";
    bookAuthor.value = "";
    bookPages.value = "";
    bookRead.value = "";
})

showLibraryBtn.addEventListener("click", () => {
    displayLibrary(myLibrary);
})

clearBtn.addEventListener("click", () => {
    myLibrary.splice(0, myLibrary.length);
    displayLibrary(myLibrary);
})

addBookBtn.addEventListener("click", (e) => {
    e.preventDefault();
    const title = bookTitle.value;
    const author = bookAuthor.value;
    const pages = bookPages.value;
    const read = bookRead.value === "read";
    if(title && author && pages) {
        addBookToLibrary(title, author, pages, read);
    }
    getInfo.close();
})

closeModalBtn.addEventListener("click", () => {
    getInfo.close();
})

addToggleEventListeners();
addDeleteListeners();