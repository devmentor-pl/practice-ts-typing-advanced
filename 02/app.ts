function findInArray<T, K extends keyof T>(arr: T[], key: K, value: T[K]) {
   return arr.find(item => item[key] === value)
  }

  type User = { id: number, name: string, age: number};

  const users: User[] = [
    {id: 1, name: "Anna", age: 20},
    {id: 2, name: "Jacek", age: 55},
    {id: 3, name: "Beata", age:44},
  ]

  const userById = findInArray(users, "id", 2)
  console.log(userById)

  type Product = { name: string, quantity: number, };

  const products: Product[] = [
    { name: "Anna", quantity: 10},
    { name: "Jacek", quantity: 15},
    { name: "Beata", quantity:20},
  ]

  const productQuantity = findInArray(products, "quantity", 15)
  console.log(productQuantity)

  
  type Party = { title: string; date: string; isOnline: boolean };

  const events: Party[] = [
    { title: "Konferencja TS", date: "2025-08-10", isOnline: true },
    { title: "Spotkanie React", date: "2025-08-12", isOnline: false },
    { title: "Warsztaty Node", date: "2025-08-15", isOnline: true },
  ];
  
  const onlineParty = findInArray(events, "isOnline", true);
  console.log(onlineParty);