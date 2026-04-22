// Функция воспроизведения звуков
function playSimple(url) {
    let audio = new Audio(url);
    audio.play();
    // Звук автоматически удалится сборщиком мусора после завершения
}

// Находим элемент на странице
let image = document.getElementById('hero');
// Находим main
let main = document.getElementById('main');

// Создаём обработку клика
image.addEventListener('click', () => {
    // Воспроизодим звук
    playSimple('coin.mp3');

    // Создаём монетку
    let coin = document.createElement('img');

    // Устанавливаем параметры
    coin.src = '025.png';
    coin.width = 40;
    coin.classList.add('coin');

    // Создаём случайную позицию
    coin.style.position = 'absolute';
    let rect = image.getBoundingClientRect();
    let left = rect.left + rect.width / 2;
    let top = rect.top + rect.height / 2;
    coin.style.top = top + 'px';
    coin.style.left = left + 'px';

    // Добавляем монетку на страницу
    main.appendChild(coin);

    // Создаём скорости
    let speed_x = (Math.random() * 20 - 10);
    let speed_y = -20;

    setInterval(() => {
        top = top + speed_y;
        left = left + speed_x;
        coin.style.top = top + 'px';
        coin.style.left = left + 'px';
        speed_y++;
    }, 20);
});