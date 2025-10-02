// function old(number){
//     function num(n){
// return n*n
//     }
    
//     return num(number)
// }



// let a = old(10)

// console.log(a);



const number = document.getElementById('number')
const button = document.querySelector('.button')
const result = document.querySelector('.result')
const square = document.querySelector('.square')


button.addEventListener('click',()=>{
let value = number.value

result.innerText = `The typed number is ${value}`
square.innerText = `The square of ${value} is ${value*value}`

})



