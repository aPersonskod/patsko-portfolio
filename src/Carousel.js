export class Carousel{
    constructor(){
        let a1 = new Art(1, "Лазурный Porsche", "15 000₽");
        let a2 = new Art(2, "Черная BMW", "продано");
        let a3 = new Art(3, "Красная Lamborghini", "13 000₽");
        this.arts = [a1, a2, a3];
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
    constructor(index, article, price) {
        this.index = index;
        this.article = article;
        this.price = price;
    }
}