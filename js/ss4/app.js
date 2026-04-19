// var
// let
// const

//======================
let fruits = ['apple', 'banana', 'orange']
// console.log(fruits[0])

// for (let i = 0; i < fruits.length; i++) {
//     console.log(fruits[i])
// }

//=======================
/// them phần tử vo cuối mãng
fruits.push('kiwi', 'jelly')
// console.log(fruits)

// ====================
// thêm phần tử vào 
fruits.splice(1,0, 'melon')
// console.log(fruits)

//==================
// tiềm kiếm phần tử trong mãng
console.log(fruits.indexOf('melon'))//kiểm tra index trong mãng phần tử

//============
// xóa phần rử trong mãng
fruits.splice(1, 2)
console.log(fruits)