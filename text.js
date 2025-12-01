/**
 * Clouser (function to return function)
 * shallow vs deep copy
 * recurison "Recursion is when a function calls itself until it reaches a base case (stop point)"
 * Promise
 */

/*
//lexical scope (في clouser)
function outer() {
  //lexical scope (determine by the postion source code )(بتشوف المكان اللي اتكتبت فيه مش اللي احناعملنا call قيه)
  let count = 0
  return function inner() { // not execution it return decleration function
    count++
    console.log(count)
  }
}

const outerCall = outer() // invoke  outer
 console.log(outerCall); 
//outer()()
outerCall()// invoke inner
outerCall()
outerCall()
outerCall()
outerCall()
outerCall()
outerCall()
outerCall()
outerCall()


let name = "global"

function outerFunc() {
  let name = "outer1"
     console.log(name)
  return function inner() { 
    console.log(name)
  }
}

const outerCall2 = outerFunc() 
outerCall2()
*/
//___________________________________________________
/*
//shallow copy vs deep copy

const str = "manar" // stack (primative )

const obj1 = { // heap (non primative)
  name : "manar",
  age : "43",
  text :{
    x :20
  }
};


// const obj2 = obj  //// shallow copy (شايفين نفس الحاجةة)

//const obj2 = {...obj1} // deep copy
const obj2 = JSON.parse(JSON.stringify(obj1))
obj2.text.x = "hello"
console.log({obj1})
console.log({obj2})

const arr = [1,2,3,4,5,6 ,[10,20]]

//const arr2 = arr;
//const arr2 = [...arr];
const arr2 = JSON.parse(JSON.stringify(arr))
arr2[6][0]=3
console.log(arr2)
console.log(arr)

*/

//___________________________________________________________

/**
 * recursion
 */

// factorial 5! = 5 * 4 * 3 * 2 * 1
//->>>> n! = n(n-1)! 
// 1! = 1
//0! = 1

// stop point

// function factorial(n) {
//   if (n==1 || n==0) return 1;
//   return n * factorial(n - 1)
  
// }

// console.log(factorial(0));

//Example :2
// function power(base, exponent) {
//     // Base case: any number to power 0 is 1
//     if (exponent === 0) {
//         return 1;
//     }
//     // Recursive case: base^exp = base × base^(exp-1)
//     return base * power(base, exponent - 1);
// }

// console.log(power(2, 3)); 
//__________________________________________________________________________________________________________________

// promises
/*
function fristStep(age) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (age > 18) {
                resolve({ message: "move to frist step ", age })
            } else {
                reject("fail")
            }
        }, 3000)
    })
}


function secondStep(age) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (age > 30) {
                resolve({ message: "move to second step ", age })
            } else {
                reject("second step fail ")
            }
        }, 3000)
    })
}



function thridStep(age) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (age > 40) {
                resolve({ message: "move to thrid step ", age })
            } else {
                reject("second step fail ")
            }
        }, 1000)
    })
}


fristStep(41).then((data) => {
    console.log(data)
    secondStep(data.age).then((message) => {
        console.log(message)
        console.log("after one ");
        thridStep(message.age).then((data2) => {
            console.log(data2)
        })
    }).catch((err) => {
        console.log({ err })
    })
}).catch((error) => {
    console.log({ error })
})



*/

