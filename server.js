const express = require("express");
const sqlite3 = require("sqlite3").verbose();

const app = express();

app.set("view engine", "ejs");

// позволяваме да чете данни от форми
app.use(express.urlencoded({ extended: true }));

// позволяваме да зарежда css, js, images
app.use(express.static("public"));

const products = [
    {
        id: 1,
        name: "Микс букет",
        price: 18,
        description: "Разнообразие от цветя",
        image: "/images/img1.jpeg"
    },
    {
        id: 2,
        name: "Пролетна нежност",
        price: 18,
        description: "Свежи цветя",
        image: "/images/img2.jpeg"
    },
    {
        id: 3,
        name: "Тропическа хармония",
        price: 22,
        description: "Стилен подарък",
        image: "/images/img3.jpeg"
    },
    {
        id: 4,
        name: "Цветно настроение",
        price: 18,
        description: "Свежи цветни лалета",
        image: "/images/img4.jpeg"
    },
    {
        id: 5,
        name: "Розова елегантност",
        price: 22,
        description: "Невероятни лилиуми",
        image: "/images/img5.jpeg"
    }
];


// =======================
// СЪЗДАВАМЕ БАЗАТА
// =======================

const db = new sqlite3.Database("database.db");

// таблици
db.run(`
CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    address TEXT,
    product TEXT
)
`);

db.run(`
CREATE TABLE IF NOT EXISTS reviews (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    content TEXT,
    product TEXT
)
`);


// =======================
// ЗАРЕЖДАНЕ НА САЙТА
// =======================


app.get("/", (req, res) => {  
    res.render("index", { products });  
});

app.get("/product/:id", (req, res) => {

    const id = req.params.id;
    const product = products.find(p => p.id == id);

    if (!product) {
        return res.send("Няма такъв продукт");
    }

    db.all(
        "SELECT * FROM reviews WHERE product = ?",
        [product.name],
        (err, reviews) => {

            if (err) {
                console.log(err);
                return res.send("Грешка при зареждане на ревюта");
            }

            res.render("product", { product, reviews });
        }
    );
});


// =======================
// ПОРЪЧКА
// =======================

app.post("/order", (req, res) => {

    const { name, address, product } = req.body;

    db.run(
        "INSERT INTO orders (name, address, product) VALUES (?, ?, ?)",
        [name, address, product]
    );

    res.send(name + ", благодарим за поръчката!");
});


// =======================
// РЕВЮ
// =======================

app.post("/review", (req, res) => {

    const { content, product } = req.body;

    db.run(
        "INSERT INTO reviews (content, product) VALUES (?, ?)",
        [content, product]
    );

    res.send("Ревюто е добавено!");
});




// =======================
// СТАРТИРАНЕ
// =======================

app.listen(3000, () => {
    console.log("Server started: http://localhost:3000");
});



