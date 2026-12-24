// class Vehicle {
//     type = "Land"
//     tyres = 4
//     doors = 2

// }

// let v1 = new Vehicle()
// console.log(v1);
// console.log(v1);

class User {
    // name = "Admin"
    // age = 24
    // city = "Delhi"

    country = "India"

    constructor(n = "", age = "", ct = "") {
        this.name = n
        this.age = age
        this.city = ct
    }
    sayHello() {
        console.log("Hello user!");
    }

    introduce() {
        this.sayHello()
        console.log("Hello my name is", this.name, "and I Live in", this.country);
    }
}

// function sayHello {

// }

let user1 = new User("Shubham", 23, "Delhi")
// console.log(user1);
user1.introduce()


// let arr = []
// let arr2 = new Array(5)
// console.log(arr2);

// let str = "Shubham"
// let str2= new String("Shubham")



