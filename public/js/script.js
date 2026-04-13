// =======================
// ПОРЪЧКА
// =======================

// намираме формата за поръчка
const orderForm = document.getElementById("orderForm");

if (orderForm) {

    orderForm.addEventListener("submit", function(event) {

        // спира презареждането на страницата
        event.preventDefault();

        // взимаме стойностите от полетата
        const nameInput = document.getElementById("name");
        const name = nameInput.value;

        // показваме съобщение
        alert(name + ", благодарим за поръчката!");

        // по желание: изчистваме формата
        orderForm.reset();
    });
}



// =======================
// РЕВЮТА
// =======================

// намираме формата за ревю
const reviewForm = document.getElementById("reviewForm");

// пак проверяваме дали съществува
if (reviewForm) {

    reviewForm.addEventListener("submit", function(event) {

        event.preventDefault();

        // взимаме текста от textarea
        const reviewInput = document.getElementById("reviewText");
        const reviewText = reviewInput.value;

        // ако е празно → нищо не правим
        if (reviewText.trim() === "") {
            return;
        }

        // намираме контейнера с ревютата
        const reviewsDiv = document.getElementById("reviews");

        // създаваме нов елемент
        const newReview = document.createElement("p");

        // добавяме текста
        newReview.textContent = reviewText;

        // добавяме най-отгоре
        reviewsDiv.prepend(newReview);

        // изчистваме полето
        reviewInput.value = "";
    });
}