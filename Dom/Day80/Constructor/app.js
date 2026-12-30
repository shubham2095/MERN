function Person(n, a, ct) {
    this.name = n;
    this.age = a;
    this.city = ct;
}

Person.prototype.sayHi = function() {
    console.log(`Hello, my name is ${this.name} and I am ${this.age} years old from ${this.city}.`);
}


const p1 = new Person("Shubham", 21, "Delhi");

console.log(p1);

p1.sayHi();

console.log(Person.__proto__);
console.log(Function.prototype);
console.log(Person.__proto__ == Function.prototype);

