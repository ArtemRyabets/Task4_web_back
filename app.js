const express = require('express');

const app = express();

const usersList = [];

app.use(express.urlencoded({ extended: false }));

app.get('/', (req, res, next) => {
    res.send(`
        <!DOCTYPE html>
        <html lang="uk">
        <head>
            <meta charset="UTF-8">
            <title>Додати користувача</title>
        </head>
        <body>
            <h1>Введіть ім'я користувача</h1>
            <form action="/add-user" method="POST">
                <input type="text" name="username" placeholder="Ім'я" required>
                <button type="submit">Надіслати</button>
            </form>
            <br>
            <a href="/users">Перейти до списку користувачів</a>
        </body>
        </html>
    `);
});

app.post('/add-user', (req, res, next) => {
    const enteredName = req.body.username;
    
    if (enteredName) {
        usersList.push(enteredName); 
    }
    
    res.redirect('/users');
});

app.get('/users', (req, res, next) => {
    if (usersList.length === 0) {
        return res.send(`
            <h1>Користувачів ще не додано!</h1>
            <p>Будь ласка, поверніться на <a href="/">головну сторінку</a> та додайте когось.</p>
        `);
    }

    const listItems = usersList.map(user => `<li>${user}</li>`).join('');

    res.send(`
        <!DOCTYPE html>
        <html lang="uk">
        <head>
            <meta charset="UTF-8">
            <title>Список користувачів</title>
        </head>
        <body>
            <h1>Список користувачів:</h1>
            <ul>
                ${listItems}
            </ul>
            <br>
            <a href="/">Додати ще одного користувача</a>
        </body>
        </html>
    `);
});


app.listen(3000, () => {
    console.log('Сервер працює на http://localhost:3000');
});