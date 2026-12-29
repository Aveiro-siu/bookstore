/* 实验 14：拖放图书到购物车（教材 20.7） */
const books = document.querySelectorAll('.img-list');
const cart = document.getElementById('ulcart');
const list = cart.querySelector('ul');
const bookType = 'application/x-book-index';

// 拖动时只传递封面序号，书名和定价从本页读取。
books.forEach((book, index) => {
    book.addEventListener('dragstart', e => {
        const data = e.dataTransfer;
        data.clearData();
        data.effectAllowed = 'copy';
        data.setData(bookType, String(index));
        cart.classList.add('dragging');
    });
    book.addEventListener('dragend', () => cart.classList.remove('dragging'));
    // 触屏和键盘也可以通过按钮加入同一本书。
    const item = book.closest('.book, .content-item, li');
    item.querySelector('button').onclick = () => addBook(book);
});

// 取消默认行为，让购物车可以接收图书。
cart.addEventListener('dragover', e => {
    e.preventDefault();
    const data = e.dataTransfer;
    data.dropEffect = data.types.includes(bookType) ? 'copy' : 'none';
});

cart.addEventListener('drop', e => {
    e.preventDefault();
    const index = e.dataTransfer.getData(bookType);
    if (!/^\d+$/.test(index) || !books[index]) return;
    addBook(books[index]);
});

// 每次拖入一本，新增一行，数量为 1，总价等于定价。
function addBook(book) {
    const price = book.dataset.price;
    const row = document.createElement('li');
    row.className = 'list-record';
    for (const value of [`《${book.alt}》`, price, 1, price]) {
        const cell = document.createElement('span');
        cell.textContent = value;
        row.appendChild(cell);
    }
    list.appendChild(row);
    list.scrollTop = list.scrollHeight;
}
