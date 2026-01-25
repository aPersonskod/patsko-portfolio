export class Carousel{
    constructor(){
        let a1Title = 'Когда искусство встречается с легендой автомобильного мира';
        let a2Title = 'Когда земная мощь встречается с авиационной инженерией';
        let a3Title = 'Когда итальянская страсть обретает форму на холсте';
        let a4Title = 'Когда любишь острые ощущения';
        let a5Title = 'Когда бирюзовый Volkswagen зовёт в путь';
        let a1TitleText = 'Этот впечатляющий портрет культового Porsche 911 Turbo S — не просто картина, это застывшая в красках энергия скорости и престижа. Работа выполнена в технике реалистичной масляной живописи с элементами импрессионизма, где каждый мазок передаёт динамику и характер легендарного суперкара.';
        let a2TitleText = 'Это не просто картина — это философское высказывание о мощи, технологиях и стремлении к совершенству. Эксклюзивная работа объединяет в одном кадре два символа абсолютной производительности: легендарный BMW X5 M и реактивный двигатель самолёта, создавая уникальную метафору безграничной силы.';
        let a3TitleText = 'Эта работа — не просто изображение автомобиля, это воплощение чистой энергии, роскоши и безудержной мощи легендарного итальянского суперкара Lamborghini. Каждый мазок кисти передаёт дух бунтарства и совершенства, который делает эту марку иконой автомобильного мира.';
        let a4TitleText = 'Изображение мотоциклиста станет отличным украшением для любого интерьера, вдохновляя на новые свершения и напоминая о том, что жизнь – это движение.';
        let a5TitleText = '"Голубая мечта" – Бирюзовый Volkswagen, словно яркий акцент в пейзаже, уверенно расположился у подножия гор, чьи вершины, кажется, пронзают самое небо. Эта сцена – свобода, путешествия и безмятежность.';
        this.arts = [
            new Art(1, "Лазурный Porsche", "15 000₽",    require('./assets/a1.png'), '2024 год', 'Холст, масло', '50х60см', a1Title, a1TitleText),
            new Art(2, "Черная BMW", "продано", require('./assets/a2.png'), '2024 год', 'Холст, масло', '80х60см', a2Title, a2TitleText),
            new Art(3, "Красная Lamborghini", "13 000₽", require('./assets/a3.png'), '2024 год', 'Холст, масло', '80х60см', a3Title, a3TitleText),
            new Art(4, "Питбайкер", "продано", require('./assets/a4.png'), '2025 год', 'Procreate', '5х4', a4Title, a4TitleText),
            new Art(5, "Голубая мечта", "13 000₽", require('./assets/a5.png'), '2023 год', 'Холст, масло', '80х60см', a5Title, a5TitleText)
        ];
        this.menuItems = [
            {header: "О себе", children: null, path: 'about'},
            {header: "Работы", children: this.arts},
            {header: "Контакты", children: null, path: 'contacts'}
        ];
    }
    
    getNextArt(art){
        let nextIndex = art.index >= this.arts.length ? 1 : art.index + 1;
        return this.arts[nextIndex - 1];
    }

    getPreviousArt(art){
        let previousIndex = art.index <= 1 ? this.arts.length : art.index - 1;
        return this.arts[previousIndex - 1];
    }
}

export class Art{
    constructor(index, article, price, photoUrl, year, material, size, title, titleText) {
        this.index = index;
        this.article = article;
        this.price = price;
        this.photoUrl = photoUrl;
        this.year = year;
        this.material = material;
        this.size = size;
        this.title = title;
        this.titleText = titleText;
    }
}