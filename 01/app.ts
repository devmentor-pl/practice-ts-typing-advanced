function createObj<T extends object, U extends object>(obj1: T, obj2: U) {
  let obj = {...obj1, ...obj2}
  return obj
}