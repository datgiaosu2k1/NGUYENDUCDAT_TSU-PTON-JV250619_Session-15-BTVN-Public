// bài 1
// let userInput = prompt(' nhập số nguyên gồm 10 phần tử phân cách bằng dấu ','');
// let arr = userInput.split(',').map(Number);
// let count = 0;
//  for( let i = 0; i < arr.length ; i++){
//     if (arr[i] >= 10){
//         count ++;

//     }
//  }
//  alert("có "+ count +" số lớn hơn hoặc bằng 10");

// bài 2
// let userInput = prompt(' nhập số nguyên gồm 10 phần tử phân cách bằng dấu ','');
// let arr = userInput.split(',').map(Number);
// let max = arr[0];
// let index = 0;
// for(let i = 0; i < arr.length;  i ++ ){
//     arr[i] > max;
//     max = arr[i];
//     index = i;

// }
// alert("Số lớn nhất là " + max + " ở vị trí thứ " + index);

// bài 3
// let userInput = prompt(' nhập số nguyên gồm 10 phần tử phân cách bằng dấu ','');
// let arr = userInput.split(',').map(Number);
// let max = arr[0];
// let sum = 0;
// for(let i = 0; i < arr.length;  i ++ ){
//     arr[i] > max;
//     max = arr[i];
//    sum = sum + arr[i];

// }
// let average = sum / arr.length;
// alert("Số lớn nhất là " + max + " tổng trung bình là " + average);

// bài 4
// let userInput = prompt("nhập string bạn muốn đảo ngược");
// let arr = userInput.split("");
// arr.reverse();
// alert(arr.join(""));

// bài 5
// let userInput = prompt(" nhập chuỗi các số nguyên cách nhau bởi dấu ","");
// let count = 0;
// let arr = userInput.split(',').map(Number);
// for(let i = 0; i < arr.length; i ++){
//     if ( arr[i] <= 0){
//         count ++
//     }
//     }
// alert(count);

// bài 6
// let arr = [];
// for( let i = 0; i < 10; i ++){
//     let randomNumber = Math.floor(Math.random()*100);
//     arr.push(randomNumber);
// }
// let number = [6, 7, 1, 12, 5, 1, 2, 11, 15, 7, 5, 2001, 2005, 8, 8, 2025];
// let userInput = +prompt(" nhập số bạn muốn kiểm tra nha!");
// let check = false;
// for (let i = 0; i < number.length; i++) {
//   if (userInput === number[i]) {
//     check = true;
//     break;
//   }
// }
// if (check === true) {
//   alert("Number " + userInput + " is in the array");
// } else {
//   alert("Number " + userInput + " is not in the array");
// }

// bài 7
// let userInput = prompt("Nhập 10 số nguyên, phân cách bằng dấu ','");
// let arr = userInput.split(',').map(Number);

// // Sắp xếp giảm dần
// arr.sort(function(a, b) {
//     return b - a; // b - a → giảm dần, a - b → tăng dần
// });

// alert("Mảng sau khi sắp xếp giảm dần: " + arr.join(', '));

// bài 8
// let userInputA = prompt("Nhập 10 số nguyên, phân cách bằng dấu ','");
// let arrA = userInputA.split(',').map(Number);
// let userInputB = prompt("Nhập 10 số nguyên, phân cách bằng dấu ','");
// let arrB = userInputB.split(',').map(Number);
// let arrC = arrA.concat(arrB);
// console.log ("Mảng c sau khi nối: " + arrC.join(', '));

// ----------------------bài luyện tập số 2--------------------------------

// bài 1
// let input =  " !!ahn yppah yàgn tộm uậc cúhc ,uậc oàhc ớt " ;
// let arr = input.split("");
// arr.reverse();
// alert(arr.join(""));

// bài 2
//  let userInput = prompt( ' mời bạn nhập vào những gì bạn muốn');
// //  let arr = userInput.split(',').map(Number); trong thường hợp user nhập có dấu phẩy.
//  let number = [];
// let count = 0;
//  for(let i = 0; i < userInput.length; i++){
//     let num = Number(userInput[i]);
//     if ( !Number.isNaN(num)){
//         number.push(num);
//         count = 1 + count;
//     }

//  }
//  console.log(number);
//  console.log(count);

// bài 3
// let userInput = prompt(" nhập những gì cậu thích vào đây ha!!!");
// alert ("số kí tự cậu nhập có phải "+ userInput.length + " hông!!!")
// gán biến ( cách ngắn gọn cho sau này lôi biến ra dùng lại)
// let count = userInput.length;
// alert ("số kí tự cậu nhập có phải "+ count + " hông!!!")


// bài 4
// let inputA = prompt("nhập những gì bạn iuuu nè!!");
// let inputB = prompt("nhập những gì bạn nghĩ tớ iuuu nè!!");
// if(inputA.toLowerCase ()=== inputB.toLowerCase()){
//     alert(" bạn với tới cùng tần số nèee, iuuu nhau nháaaa")
// }else{
//     alert(" èoooo!!! chúng mình chưa có cùng suy nghĩ chơi lại đi hihihi!!!")
// }

// bài 5
// let userInput = prompt(" nhập những gì cậu thích vào đây ha!!!");
// let arr = userInput.split("");
// let findIndex = -1;
// for( let i = 0; i < arr.length ; i++){
//     if(arr[i]==="-"){
//         findIndex = i;
//      break;
//     }
     

// }if( findIndex === -1){
//     alert(" không tìm thấy dấu " + "-" + " này đâu nha cậu") 
// }else{
//     arr[findIndex] = "_";
//     let newArr = arr.join("");

//     alert( " tớ đã thay đổi thành dấu gạch dưới trong chuỗi r nhá " + newArr);
// }