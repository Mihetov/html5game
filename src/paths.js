// Пути к ресурсам игры
const GameResources = {
    // Путь к папке с ресурсами
    basePath: 'src/',
    
    // Изображения кристаллов/камней
    gems: [
        'src/gems/gem1.png', // красный
        'src/gems/gem2.png', // синий
        'src/gems/gem3.png', // зеленый
        'src/gems/gem4.png', // желтый
        'src/gems/gem5.png', // фиолетовый
        'src/gems/gem6.png', // оранжевый
        'src/gems/gem7.png'  // бирюзовый
    ],
    
    // Фоновое изображение
    background: 'src/background.jpg',
    
    // Логотип игры
    logo: 'src/logo.png',
    
    // Звуковые эффекты (опционально)
    sounds: {
        match: 'src/sounds/match.mp3',
        swap: 'src/sounds/swap.mp3',
        win: 'src/sounds/win.mp3'
    }
};

// Цвета для запасного варианта (если изображения не загружены)
const GemColors = [
    '#FF4444', // красный
    '#4444FF', // синий
    '#44FF44', // зеленый
    '#FFFF44', // желтый
    '#FF44FF', // фиолетовый
    '#FF8844', // оранжевый
    '#44FFFF'  // бирюзовый
];

// Проверка доступности ресурсов
async function checkResourceExists(url) {
    try {
        const response = await fetch(url, { method: 'HEAD' });
        return response.ok;
    } catch {
        return false;
    }
}

// Предзагрузка изображений
function preloadImages() {
    const images = [];
    
    // Предзагрузка кристаллов
    GameResources.gems.forEach((gemPath, index) => {
        const img = new Image();
        img.src = gemPath;
        img.dataset.index = index;
        images.push(img);
    });
    
    // Предзагрузка фона
    const bgImage = new Image();
    bgImage.src = GameResources.background;
    images.push(bgImage);
    
    // Предзагрузка логотипа
    const logoImage = new Image();
    logoImage.src = GameResources.logo;
    images.push(logoImage);
    
    return images;
}
