// class Parent {
//     constructor (p1) {
//         this.p1 = p1
//     }
// }

// const p1 = new Parent("qwerty")
// console.log(p1);


// // single inheritance


// class Child extends Parent {
//     constructor(p1,p2) {
//         super(p1)
//         this.p2 = p2
//     }
// }

// const c1 = new Child(1, true)
// console.log(c1);



// // hierachical inheritancee


// class Child2 extends Parent {
//     constructor (p1, p3) {
//         super(p1)
//         this.p3 = p3
//     }
// }

// const c2 = new Child2(2, true)
// console.log(c2);


// // multilevel inheritance

// class GrandChild extends Child {
//     constructor(p1, p2, p4) {
//         super(p1, p2)
//         this.p4 = p4 
//     }
// }

// const gc = new GrandChild(1,2,3)
// console.log(gc);




// class GrandParent {
//     constructor(n) {
//         this.name = n;
//     }

//     greet() {
//         console.log(`Namaste my name is ${this.name}`);
//     }
// }


// class Parent extends GrandParent {
//     constructor(n, s) {
//         super(n)
//         this.salary = s;
//     }

//     greet() {
//         console.log(`Hello my name is ${this.name}`);
//     }
// }


// class Child extends Parent {
//     constructor(n, s, m) {
//         super(n, s)
//         this.married = m
//     }

//     greet() {
//         console.log(`Aur launde, mera name hai ${this.name}`);
//     }
// }

// const gp = new GrandParent("Ashok")
// const p = new Parent("Sanjeev", 100000)
// const c = new Child("Shubham", 100000, false)

// const p2 = new GrandParent()


// console.log(gp);
// console.log(p);
// console.log(c);


// gp.greet()
// p.greet()
// c.greet()
// p2.greet()


// Method Overriding

// function sum(a, b) {
//     console.log(a + b);
// }

// function sum(a, b, c) {
//     console.log(a + b + c);
// }

// sum(1,2)
// sum(1,2,3)




class Person {
    constructor(naam) {
        this.name = naam
    }

    greet(){
        console.log(`Hello, I am ${this.name}`);
    }

    greet(name) {
        console.log(`Hello, I am ${this.name} , how are you doing ${name}?`);
    }
}

const p1 = new Person("Shubham")

p1.greet("Anshul")
p1.greet()