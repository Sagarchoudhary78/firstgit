// let arr = [1.123, 2, "sagar", "dagar", 4, 8,2,5,81];

// for (i = 0; i < arr.length; i++) {
//   console.log(arr[i]);
// }
// arr.push(123)
// arr.pop()
// arr.shift()
// arr.unshift(12)
// console.log(arr)

// to excess elements from last
// console.log(arr[arr.length-5])

// to know the type of array (which is object)
// console.log(typeof arr[2])
// console.log(typeof arr)

// Array methods

// let even=[2,4,6,8,10,12,8]
// let odd=[1,3,5,7,9]
// to print array like 1-2-3-4 we use join
// console.log(even.join("-"))
// to merge to strings we use concat
// console.log(even.concat(odd))
// to search an item we use indexOf

// console.log(even.indexOf(8))
// console.log(even.lastIndexOf(8))

// to check if a value is present on array or not we use include()

// console.log(odd.includes(9))

//slice()
// console.log(even.slice(1,3))

// splice()
// even.splice(0,2,1,3)
// console.log(even)

// let arr =["Banana","banana","Aura","Apple","Mango","Cherry"]
// console.log(arr)
// console.log(arr.sort())

let data={
    name:"Sagar",
    rollno:21,
    class:"B.tech cs",
    marks:{
        maths:90,
        science:86
    }
}

console.log(data)
console.log(data.class)
console.log(data.marks.maths)
 data.city="Gurugram"
 console.log(data)