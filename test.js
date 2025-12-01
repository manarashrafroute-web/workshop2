
// pass function 
/*

function one(fn , fn3) {
    setTimeout(() => {
        console.log(fn)
        console.log("one")
        fn(fn3)
    }, 3000)
}


function two(fn) {
    setTimeout(() => {
        console.log("two")
        fn()
    }, 2000)
}

function three() {
    setTimeout(() => {
        console.log("three")
    }, 1000)
}

// one()//3s
// two()//2s

// one(two)
// one(three)

one (two , three)
*/


//______________________________________________________________________________________________________________________
// call backs

/*
function one(callBack) {
    setTimeout(() => {
        console.log("one")
        callBack()
    }, 3000)
}

function two(callBack) {
    setTimeout(() => {
        console.log("two")
        callBack()
    }, 2000)
}


function three(callBack) {
    setTimeout(() => {
        console.log("three")
        callBack()
    }, 1000)
}

// one(() => {
//     two(() => {
//         three(() => {
//             one(() => {
//                 two(() => {
//                     three(() => {
//                         one(() => {
//                             two(() => {
//                                 three(() => {
                                   
//                                 })

//                             })

//                         })
//                     })

//                 })

//             })
//         })

//     })

// })

*/


//______________________________________________________________________________________________________________________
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

//______________________________________________________________________________________________________________________
//async await
/*
function findOne(age) {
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

function hashPassword(password) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (password) {
                resolve({ message: "password hash" })
            } else {
                reject("fail")
            }
        }, 3000)
    })
}


function senEmail(message) {
    setTimeout(() => {
        console.log(message)
    }, 2000)
}


async function signUp(age) {
    try {
        const result = await findOne(age)
        console.log({ result })
        const hash = await hashPassword(result.age)
        console.log({ hash })
        senEmail("hi")
        console.log("done")
        // .catch((err)=>{
        //     console.log(err)
        //   //  return err
        // })

    } catch (error) {
        console.log({ error })
    }
}

signUp(30)


*/

//______________________________________________________________________________________________________________________
// all - all settled - any - race

// function getUsers(age) {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {

//             if (age > 18) {
//                 resolve({ email: "manr@gmail .com", password: 39838 })
//             } else {
//                 reject("faild to get users ")
//             }
//         }, 3000)
//     })
// }


// function getProducts(ids) {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             if (ids) {
//                 resolve("success")
//             } else {
//                 reject("faild to get products ")
//             }
//         }, 5000)
//     })
// }


// async function test(age, ids) {
//     // const users = await getUsers(age)
//     // const products = await getProducts(ids)
//     //console.log(users, products)
//     // return { users , products}

//     //const result = await Promise.allSettled([getUsers(age), getProducts(ids)])
//     try {
//         // const result = await Promise.all([getUsers(age), getProducts(ids)])
//         //const result = await Promise.any([getUsers(age), getProducts(ids)])
//         const result = await Promise.race([getUsers(age), getProducts(ids)])

//         console.log(result)
//     } catch (error) {
//         console.log({ error })
//     }
// }

// console.log(test(50,2))




//______________________________________________________________________________________________________________________
// for each

// let data = [10, 20, 3, 4]

// data.forEach((ele, index, array) => {
//     console.log({ ele, index, array, time: Date.now() })
//     console.log(test(5, 2))
// })

// const students = [
//     { id: 0, name: "manar", gender: "female" },
//     { id: 1, name: "manar", gender: "female" },
//     { id: 2, name: "manar", gender: "female" },
// ]

// students.forEach((ele) => ele.gender = ele.name.toUpperCase())
// console.log(students)

// ______________________________________________________________________________________________________________________
// for of

// for (const [index, element] of data.entries()) { // errorr not itreable
//     console.log({ index, element })
//     const result = await getUsers(40)
//     console.log({ result })
//     break;
// }

// for (const element of data) {
//     console.log({
//         element,
//         index: data.indexOf(element)
//     })
// }

//______________________________________________________________________________________________________________________
// for loop
// const text = "ewjrhrhhru"
// for (let index = 0; index < data.length; index++) {
//     console.log({
//         index,
//         ele: data[index]
//     })
// }

//______________________________________________________________________________________________________________________
//for in
// for (const key in data) {
//     console.log(key)
// }

// const person = {
//     name: "manar",
//     age: "40",
//     gender: "female"
// }

// for (const key in person) {
//     console.log(key)
//     console.log(person[key])
//     console.log(key + " : " + person[key])
// }