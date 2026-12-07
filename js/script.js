// Массив с данными трёх проектов
const slides = [
    {
        image: 'images/Desktop - 1.jpg',
        alt: 'Интерьер первого проекта',
        description: 'Современный интерьер с продуманным дизайном, функциональной мебелью и уютной атмосферой.',
        city: 'Майкоп',
        area: '81 м²',
        year: '2024'
    },
    {
        image: 'images/Desktop - 2.jpg',
        alt: 'Интерьер второго проекта',
        description: 'Стильный интерьер с гармоничным сочетанием цветов, мебели и освещения.',
        city: 'Сочи',
        area: '97 м²',
        year: '2023'
    },
    {
        image: 'images/Desktop - 3.jpg',
        alt: 'Интерьер третьего проекта',
        description: 'Комфортное пространство с современными решениями и продуманной планировкой.',
        city: 'Москва',
        area: '110 м²',
        year: '2025'
    }
];

// Получаем HTML-элементы
const slideImage = document.getElementById('slide-image');
const slideDescription = document.getElementById('slide-description');
const slideCity = document.getElementById('slide-city');
const slideArea = document.getElementById('slide-area');
const slideTime = document.getElementById('slide-year');

const prevButton = document.getElementById('prev-slide');
const nextButton = document.getElementById('next-slide');

const navigationLinks = document.querySelectorAll('.slider__link');
const dots = document.querySelectorAll('.slider__dot');

// Индекс текущего слайда
let currentSlide = 0;

// Функция переключения слайда
function showSlide(index) {

    // Проверяем границы массива
    if (index >= slides.length) {
        currentSlide = 0;
    } else if (index < 0) {
        currentSlide = slides.length - 1;
    } else {
        currentSlide = index;
    }

    // Получаем данные текущего проекта
    const slide = slides[currentSlide];

    // Обновляем фотографию и описание
    slideImage.src = slide.image;
    slideImage.alt = slide.alt;
    slideDescription.textContent = slide.description;

    // Обновляем характеристики
    slideCity.textContent = slide.city;
    slideArea.textContent = slide.area;
    slideTime.textContent = slide.year;

    // Обновляем активную верхнюю ссылку
    navigationLinks.forEach((link, index) => {
        link.classList.toggle('active', index === currentSlide);
    });

    // Обновляем активную точку
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentSlide);
    });
}

// Переключение на следующий слайд
nextButton.addEventListener('click', () => {
    showSlide(currentSlide + 1);
});

// Переключение на предыдущий слайд
prevButton.addEventListener('click', () => {
    showSlide(currentSlide - 1);
});

// Переключение по точкам
dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        showSlide(index);
    });
});

// Переключение по верхним ссылкам
navigationLinks.forEach((link, index) => {
    link.addEventListener('click', (event) => {
        event.preventDefault();
        showSlide(index);
    });
});

// Показываем первый слайд при загрузке страницы
showSlide(0);
