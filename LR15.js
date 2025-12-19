//Вопрос 1: 
let mathExample = "Math.sqrt(9) = " + Math.sqrt(9);
let dateExample = "new Date().toLocaleString() = " + new Date().toLocaleString();
let arrayExample = "['яблоко','апельсин','банан'].length = " + ['яблоко', 'апельсин', 'банан'].length;
let docExample = "document.title = '" + document.title + "'";
document.getElementById("output1").textContent =
    mathExample + " | " + dateExample + " | " + arrayExample + " | " + docExample;

//Вопрос 2:
let fruit = {
    name: "Яблоко",
    color: "красный",
    weight: 150,
    isSweet: true,
    getDescription: function () {
        return this.name + " - " + this.color + ", вес: " + this.weight + "г";
    }
};

let fruit2 = {
    name: "Лимон",
    color: "желтый", 
    weight: 120,
    isSweet: false,
    getDescription: function () {
        return this.name + " - " + this.color + ", " + (this.isSweet ? "сладкий" : "кислый");
    }
};

document.getElementById("output2").textContent =
    "Создан объект fruit: { name: '" + fruit.name + "', color: '" + fruit.color + "', weight: " + fruit.weight + ", isSweet: " + fruit.isSweet + " }; " +
    "Создан объект fruit2: { name: '" + fruit2.name + "', color: '" + fruit2.color + "', weight: " + fruit2.weight + ", isSweet: " + fruit2.isSweet + " }";

//Вопрос 3: 
document.getElementById("output3").textContent =
    "fruit → Название: " + fruit.name + ", цвет: " + fruit.color + ", getDescription(): " + fruit.getDescription() + "; " +
    "fruit2 → Название: " + fruit2.name + ", цвет: " + fruit2.color + ", getDescription(): " + fruit2.getDescription();

// Вопрос 4: 
delete fruit.isSweet;
delete fruit2.isSweet;
document.getElementById("output4").textContent =
    "Удалено свойство isSweet: fruit.isSweet = " + fruit.isSweet + ", fruit2.isSweet = " + fruit2.isSweet;

// Вопрос 5: 
let check1 = ("name" in fruit) + ", " + fruit.hasOwnProperty("weight");
let check2 = ("name" in fruit2) + ", " + fruit2.hasOwnProperty("weight");
document.getElementById("output5").textContent =
    "fruit: (name in fruit, hasOwnProperty('weight')) = " + check1 + "; " +
    "fruit2: (name in fruit2, hasOwnProperty('weight')) = " + check2;

// Вопрос 6: 
let result6_1 = "";
for (let key in fruit) {
    result6_1 += key + ": " + fruit[key] + "; ";
}
let result6_2 = "";
for (let key in fruit2) {
    result6_2 += key + ": " + fruit2[key] + "; ";
}
document.getElementById("output6").textContent =
    "fruit → " + result6_1 + "\nfruit2 → " + result6_2;