// —————————————————————————————————
// БАЗОВЫЙ КЛАСС (СЕМЬЯ)
// —————————————————————————————————

class FamilyMember {
    // ИНКАПСУЛЯЦИЯ: приватные поля
    #name;
    #age;

    constructor(name, age) {
        this.#name = name;
        this.#age = age;
    }

    getName() {
        return this.#name;
    }

    getAge() {
        return this.#age;
    }

    //  АБСТРАКЦИЯ + ПОЛИМОРФИЗМ: общий интерфейс, должен быть реализован в подклассах
    introduce() {
        throw new Error("Метод introduce должен быть реализован в подклассе");
    }

    //  ПОЛИМОРФИЗМ: один и тот же метод, но разное поведение в разных классах
    dailyRoutine() {
        return `${this.getName()} занят.`;
    }

    //  РАБОТА С this В АСИНХРОННОМ КОДЕ (setTimeout)
    startMorningRitual(timeout) {
        console.log(`${this.getName()} начинает умыватся...`);

        // Важно: стрелочная функция сохраняет правильный this
        setTimeout(() => {
            console.log(`${this.getName()} закончил(а) умыватся.`);
        }, timeout);
    }
}


// —————————————————————————————————
// ДОЧЕРНИЕ КЛАССЫ
// —————————————————————————————————

class Grandpa extends FamilyMember {
    //  НАСЛЕДОВАНИЕ: extends + super()
    constructor(name, age, hobby = "рыбалка") {
        super(name, age); // вызов базового конструктора
        this.hobby = hobby;
    }

    introduce() {
        //  ПОЛИМОРФИЗМ: один и тот же метод, но своя реализация
        return `${this.getName()} это дедушка, ему ${this.getAge()}.`;
    }

    dailyRoutine() {
        return `${this.getName()} читает газету и думает о ${this.hobby}.`;
    }
}

class Grandma extends FamilyMember {
    constructor(name, age, cookingStyle = "Очень вкусный") {
        super(name, age);
        this.cookingStyle = cookingStyle;
    }

    introduce() {
        return `${this.getName()} это бабушка, ей ${this.getAge()}.`;
    }

    dailyRoutine() {
        return `${this.getName()} готовит ${this.cookingStyle} пирог.`;
    }
}

class Mama extends FamilyMember {
    constructor(name, age, job = "учитель") {
        super(name, age);
        this.job = job;
    }

    introduce() {
        return `${this.getName()} это мама, ей ${this.getAge()}, ее професия ${this.job}.`;
    }

    dailyRoutine() {
        return `${this.getName()} готовит завтрак и следит за домом.`;
    }
}


// —————————————————————————————————
// ПОЛИМОРФИЗМ + ПРОВЕРКА this В АСИНХРОННОМ КОДЕ
// —————————————————————————————————

//  МАССИВ ОБЪЕКТОВ РАЗНЫХ КЛАССОВ (но все наследники FamilyMember)
const grandHome = [
    new Grandpa("Борис", 72, "рыбалка"),
    new Grandma("Анна", 68, "очень вкусный"),
    new Mama("Ольга", 40, "Учитель"),
];

//  ПОЛИМОРФИЗМ: один и тот же метод introduce() у разных классов
console.log("=== Представление семьи (полиморфизм) ===");
grandHome.forEach((member) => {
    console.log(member.introduce());
});

//  ПОЛИМОРФИЗМ: один и тот же dailyRoutine() ведёт себя по‑разному
console.log("\n=== Утренние рутины (полиморфизм) ===");
grandHome.forEach((member) => {
    console.log(member.dailyRoutine());
});

//  ПРОВЕРКА РАБОТЫ this В АСИНХРОННОМ СЛОЕ
console.log("\n=== Запуск утренних ритуалов с задержкой (setTimeout + this) ===");
grandHome.forEach((member) => {
    member.startMorningRitual(800 + Math.random() * 1200); 
});