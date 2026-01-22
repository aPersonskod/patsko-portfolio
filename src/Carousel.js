export class Carousel{
    constructor(){
        let a1 = new Art(0, "Лазурный Porsche", "15 000₽");
        let a2 = new Art(1, "Черная BMW", "продано");
        let a3 = new Art(2, "Красная Lamborghini", "13 000₽");
        this.arts = [a1, a2, a3];
    }
}

export class Art{
    constructor(index, article, price) {
        this.index = index;
        this.article = article;
        this.price = price;
    }
}