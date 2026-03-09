// Подключаем нужные библиотеки
const express = require('express');
const path = require('path');

// Создаём приложение
const app = express();
const PORT = 3000; // Порт, на котором будет висеть сервер

// Переменная-счётчик (хранится в памяти)
let visitCount = 0;

// Раздаём статические файлы (папка, где лежит index.html)
app.use(express.static(path.join(__dirname, './')));

// Обрабатываем адрес /count
app.get('/count', (req, res) => {
    visitCount++; // Увеличиваем счётчик на 1
    console.log('Был запрос, счётчик стал:', visitCount);
    res.send(visitCount.toString()); // Отправляем число обратно на страницу
});

// Запускаем сервер
app.listen(PORT, () => {
    console.log(`Сервер счётчика запущен: http://localhost:${PORT}`);
});
