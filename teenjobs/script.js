// Конфиг Firebase (вставь свой из Firebase Console)
const firebaseConfig = {
  apiKey: "AIzaSyCznOLzwbWs6apum32Vl8mpDHDzCQiKtGg",
  authDomain: "podrabotka-6ea0c.firebaseapp.com",
  databaseURL: "https://podrabotka-6ea0c-default-rtdb.firebaseio.com",
  projectId: "podrabotka-6ea0c",
  storageBucket: "podrabotka-6ea0c.appspot.com",
  messagingSenderId: "813320483497",
  appId: "1:813320483497:web:db066855a06bead6bd6fb8",
  measurementId: "G-2ZFKQGBWTY"
};

// Инициализация Firebase
firebase.initializeApp(firebaseConfig);
const database = firebase.database();

const ordersUl = document.getElementById('orders-ul');
const addBtn = document.getElementById('add-btn');

addBtn.addEventListener('click', (e) => {
    e.preventDefault();

    const title = document.getElementById('order-title').value.trim();
    const desc = document.getElementById('order-desc').value.trim();
    const price = document.getElementById('order-price').value.trim();
    let telegram = document.getElementById('order-telegram').value.trim();

    if (!title || !desc || !price || !telegram) {
        alert('Заполните все поля!');
        return;
    }

    const telegramNick = telegram.replace(/^@/, '');

    const newOrderRef = database.ref('orders').push();
    newOrderRef.set({ title, desc, price, telegram: telegramNick });

    // очищаем поля
    document.getElementById('order-title').value = '';
    document.getElementById('order-price').value = '';
    document.getElementById('order-desc').value = '';
    document.getElementById('order-telegram').value = '';
});

// Слушаем все заказы в реальном времени
database.ref('orders').on('value', (snapshot) => {
    const data = snapshot.val();
    ordersUl.innerHTML = '';

    if (!data) {
        ordersUl.innerHTML = '<p style="text-align:center; color:#777;">Список заказов пуст</p>';
        return;
    }

    Object.keys(data).forEach(key => {
        const order = data[key];
        const li = document.createElement('li');

        li.innerHTML = `
            <div class="card-header">
                <span>${order.title}</span>
                <span>${order.price}₽</span>
            </div>
            <div class="card-body">
                <p>${order.desc}</p>
                <button onclick="window.open('https://t.me/${order.telegram}', '_blank')">Связаться в Telegram</button>
                <button class="delete-btn">Удалить</button>
            </div>
        `;

        li.querySelector('.card-header').addEventListener('click', () => {
            li.classList.toggle('active');
        });

        li.querySelector('.delete-btn').addEventListener('click', (e) => {
            e.stopPropagation();
            database.ref('orders/' + key).remove();
        });

        ordersUl.appendChild(li);
    });
});
