if(!Array.prototype.binarySearch) {
    Array.prototype.binarySearch = function(tar) {
        let left = 0;
        let right = this.length - 1;

        while (left <= right) {
            let mid = Math.floor((left + right) / 2);

            if (this[mid] === tar) {
                return mid;
            }
            else if (this[mid] < tar) {
                left = mid + 1;
            }
            else {
                right = mid - 1;
            }
    }
    return -1;
    }
}

Array.prototype.sum = function(arr) {
    return 0;
}


const mainTag = document.getElementById("main");

let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
console.log(arr.binarySearch(7));

arr.sum = function() {
    let sum = 0;
    for (let i = 0; i < this.length; i++) {
        sum += this[i];
    }
    return sum;
};

for (let i = 1; i <= 10; i++) {
    const data = document.createElement("div");
    data.innerText = `Data ${i}`;
    mainTag.append(data);
}

console.log(arr.sum());
