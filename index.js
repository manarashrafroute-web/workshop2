/**
 * Clouser (function to return function)
 * shallow vs deep copy
 * recurison "Recursion is when a function calls itself until it reaches a base case (stop point)"
//  * Promise
//  */


// // promises
// // async -await 

// // signUp ( data ( name , email , password) ) // hash 123 =(fhskhgufis jij jghj hgfjw fk)

// function findOne(age) {  // 3s
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             if (age > 18) {
//                 resolve({ email: "manar@gmail.com", age })
//             } else {
//                 reject("fail")
//             }
//         }, 3000)
//     })
// }


// function hashPassword(age) {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             if (age > 30) {
//                 resolve({ message: " hashing success" })
//             } else {
//                 reject("fail2")
//             }
//         }, 2000)
//     })
// }

// // findOne(40).then((data) => {
// //     console.log(data); // 3s

// // })

// function sendemail(message) {
//     setTimeout(() => {
//         console.log(message);

//     }, 1000)
// }


// async function signUp(age) {
//     try {
//         const result = await findOne(age) //3s
//          sendemail("hi") // 1s
//         console.log({ result });

//     } catch (error) {
//         console.log({ error });
//     }
// }
// signUp(23)

let data = [1, 2, 3, 4, 5, 6]



/// for loop array -- string
// for each arr 



for (const element of data) { // array 
    console.log({
        element,
        index: data.indexOf(element)
    });
}


