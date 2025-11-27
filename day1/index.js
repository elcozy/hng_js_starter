// string - ""/ ''
// number - 0 float 0.1
// boolean - true / false

// var
// let
// const

// var mySchool = "Covenant";
// let myName = "Reynolds";
// const score = 50;

// console.log("myName1:", myName);
// console.log("score1:", score);
// console.log("mySchool1:", mySchool);

// var isTableValid = false;

// mySchool = "Covenant2";

// myName = "Vincent";
// score = 100;

// console.log("myName2:", myName);
// console.log("score2:", score);
// console.log("mySchool2:", mySchool);

// function nameOfFunction() {
//     var mySchool = "Covenant";
//     let myName = "Reynolds";
// }

// const nameOfFunc = () => {
//     var mySchool = "Covenant";
// };

// var mySchool = "Covenant";

// document.getElementById;
// document.getElementsByTagName;
// document.get

const mainTagId = document.getElementById("mainTag");

//
///
if (mainTagId) {
    mainTagId.style.background = "purple";
    // mainTagId.style.fontSize = "50px";
}

// console.log(mainTagClass);
// console.log(mainTagClass2);

// const mainTagClass = document.getElementsByClassName("main-tag");
// const mainTagClass2 = document.querySelector("main-tag");

const clickBtn = document.querySelector("button");

// console.log(mainTagId);

// console.log(clickBtn);
// let score1 = 0;

// if (clickBtn) {
//     clickBtn.style.backgroundColor = "green";
//     clickBtn.style.borderRadius = "5px";
//     clickBtn.style.padding = "10px 20px";
//     clickBtn.style.border = "0";
//     clickBtn.style.color = "white";
//     clickBtn.style.cursor = "pointer";
//     //
//     //

//     const btnFunc = () => {
//         // console.log("first button function");
//         score1 = score1 + 1;
//         // score1 += 1;

//         // console.log(score1);

//         // if (mainTagId) {
//         //     // Html
//         //     // mainTagId.textContent = "Hello world counter -" + score1;
//         //     // mainTagId.textContent = `Hello world counter - ${score1}`;
//         //     // mainTagId.textContent = "Text content changed";
//         //     // mainTagId.style.background = "purple";
//         //     // mainTagId.style.fontSize = "50px";
//         // }
//     };

//     clickBtn.addEventListener("click", btnFunc);
// }

const solve = () => {
    const result = document.getElementById("result");
    const num1 = document.getElementById("num1");
    const num2 = document.getElementById("num2");
    const solveBtn = document.getElementById("solve");

    if (solveBtn) {
        solveBtn.addEventListener("click", () => {
            if (!num1 || !num2) return;
            // parseFloat

            const number1 = Number(num1.value);
            const number2 = Number(num2.value);
            // console.log(typeof number1, typeof number2, num1.value);
            // return;
            // + : addition
            // - :  subtraction
            // / : division
            // * : multiplication

            const solved = number1 / number2;
            console.log(solved);

            if (result) {
                result.textContent = `${solved}`;
            }

            // if (result) result.textContent = `${solved}`;

            // console.log(num1, num2, solveBtn, result);
        });
    }
};

solve();
