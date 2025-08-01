function findInArray(arr, key, value) {
    return arr.find(function (item) { return item[key] === value; });
}
var users = [
    { id: 1, name: "Anna", age: 20 },
    { id: 2, name: "Jacek", age: 55 },
    { id: 3, name: "Beata", age: 44 },
];
var userById = findInArray(users, "id", 2);
console.log(userById);
var products = [
    { name: "Anna", quantity: 10 },
    { name: "Jacek", quantity: 15 },
    { name: "Beata", quantity: 20 },
];
var productQuantity = findInArray(products, "quantity", 15);
console.log(productQuantity);
var events = [
    { title: "Konferencja TS", date: "2025-08-10", isOnline: true },
    { title: "Spotkanie React", date: "2025-08-12", isOnline: false },
    { title: "Warsztaty Node", date: "2025-08-15", isOnline: true },
];
var onlineParty = findInArray(events, "isOnline", true);
console.log(onlineParty);
