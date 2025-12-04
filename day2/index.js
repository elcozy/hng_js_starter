// let arrayList = ["Names", 0, false, ["Names", 0, false]];

// // const obj1 = {
// //     address: " Lagos",
// //     name: "Obi",
// //     run: () => {
// //         return "I am running...";
// //     },
// // };

// console.log(arrayList);

// // arrayList.push("Lagos");
// // const lastItem = arrayList.pop();

// // arrayList.push("Lagos"); // add an item to the END of the array
// // arrayList.pop(); // removes from the the END of the array
// // arrayList.shift(); // removes from the FROM of the array
// // arrayList.unshift("Abuja"); //// add an item to the FRONT of the array
// // arrayList.forEach((curr, index) => {
// //     console.log(index, curr);
// // });
// // const lastItem =

// console.log(arrayList);

// // console.log(obj1, obj1.run());

// // obj1.name;
// // arrayList[0]
// // console.log(arrayList, arrayList[2]);

// //

// const shopping = ["Rice", "Beans", "Eggs", "Bread"];

// shopping.push("Apple");

// console.log(shopping);

// //how to remove rice from the shopping arrayList?
// shopping.shift();

// console.log(shopping);

// // object

// // const player1 = [
// //     "Reynolds",
// //     99,
// //     34,
// //     () => {
// //         console.log("Player R hits");
// //     },
// // ];

// const player = {
//     name: "Reynolds",
//     level: 34,
//     health: 99,
//     hit: (name) => {
//         console.log("Player R hits", name);
//     },
//     datarrrr: {
//         level: 34,
//         health: 99,
//         bonuses: [34, 32],
//     },
// };

// player.hit("122");

// const data = player.datarrrr;

// // console.log(data);

// // console.log(data.bonuses[0]); // first item in the bonuses
// // console.log(data.bonuses[1]); // first item in the bonuses

// // console.log(data.health);
// // console.log(data.level);

// // player["hit"]("200");

// // console.log()

// // console.log(player.datarrrr.level);

// // console.log(player["datarrrr"]["level"]);

// //

// const todoListArr = [];

// const todoInput = document.getElementById("todoInput");
// const todoBtn = document.getElementById("todoBtn");
// const todoList = document.getElementById("todoList");

// // console.log(todoInput, todoBtn, todoList);
// const renderList = () => {
//     if (todoList) todoList.innerHTML = "";
//     console.log(todoListArr);
//     todoListArr.forEach((item, idx) => {
//         const li = document.createElement("li"); //     <li></li>
//         const span1 = document.createElement("span");
//         const removeBtn = document.createElement("button");
//         removeBtn.addEventListener("click", () => {
//             console.log("i am at index", idx);
//             todoListArr.splice(idx, 1);
//             renderList();
//         });
//         removeBtn.textContent = "x";
//         li.appendChild(span1);
//         li.appendChild(removeBtn);
//         span1.textContent = item;
//         todoList?.appendChild(li); //<ul id="todoList"><li>todo lastItem<</li> </ul>
//     });
// };

// const onAddTask = () => {
//     if (todoInput) {
//         // handle cases where input is empty
//         const todoVal = todoInput.value.trim();
//         const hasLetter = todoVal.length >= 1;

//         console.log(todoInput.value, todoVal);
//         if (hasLetter) {
//             todoListArr.push(todoVal);
//             // clear input after being added to array
//             todoInput.value = "";
//             renderList();
//         }
//         // console.log(todoListArr);
//         // console.log(todoInput.value);
//     }
// };

// todoBtn?.addEventListener("click", onAddTask);

// todoInput?.addEventListener("keydown", (e) => {
//     console.log(e);
//     if (e.code === "Enter" || e.key === "Enter") {
//         console.log("keypress =>", e);
//         onAddTask();
//     }
// });

// // todoInput?.addEventListener("keydown", (ef) => {
// //     // console.log(e);
// //     const key = "Enter";

// //     const key2 = " Enter";

// //     if (ef.key === "Enter") {
// //         console.log("ey", ef);
// //     } // find error

// //hasLetter
// // // if (todoInput) {
// //     todoInput?.addEventListener("keyduwn", (ef, e) => {
// //         if (e.key === " Enter") {
// //             console.log("ey", ef);
// //         }
// //     });
// // // }

// // const testFunc = (a) => {
// //     console.log(a, b, c, d, e, f, g);
// // };

// // testFunc(1, 2, 3, 4, 5, 6, 67);
// //

// // Promise, Async

// const waitFor = async () => {
//     // step 1
//     // step 2
//     const fetchData = async () => {
//         try {
//             const getTodo = await fetch(
//                 "https://jsonplaceholder.typicode.com/todos/1"
//             );
//             const getTodo2 = await getTodo.json();
//             console.log("getTodo2", getTodo2);
//         } catch {
//             throw new Error("issue");
//         }
//     };

//     await fetchData();

//     console.log("step 2");
//     await new Promise((res, rej) => {
//         try {
//             fetch("https://jsonplaceholder55.typicode.com/todos/1")
//                 .then(() => {
//                     return `and bar+`;
//                 })
//                 .then((value) => `${value} and bar again+`)
//                 .then((value) => `${value} and again+`)
//                 .then((value) => `${value} and again+`)
//                 .then((value) => {
//                     console.log(value);
//                 })
//                 .catch((err) => {
//                     console.warn(err);
//                 })
//                 .finally(() => {
//                     console.log("finally");
//                     res("g");
//                 });
//             // .then((response) => response.json())
//             // .then((json) => {
//             //     console.log(json);
//             //     res("");
//             // })
//             // .catch(() => {})
//             // .finally(() => {});
//         } catch (e) {
//             console.warn(e);
//             res("g");
//             // rej();
//         }
//     });

//     await new Promise((res, rej) => {
//         try {
//             fetch("https://jsonplaceholder.typicode.com/todos/1")
//                 .then((response) => response.json())
//                 .then((json) => {
//                     console.log(json);
//                     res("");
//                 });
//         } catch {
//             rej();
//         }
//     });
//     console.log("1");

//     const getTodo = await fetch("https://jsonplaceholder.typicode.com/todos/1");
//     const getTodo2 = await getTodo.json();
//     console.log("getTodo2", getTodo2);

//     // setTimeout(() => {
//     //     console.log("2");
//     // }, 500);

//     // console.log("2");
//     // console.log("3");
//     // console.log("4");
//     // console.log("5");
//     // await setInterval
// };

// waitFor();

// class PromiseTest {
//     eat() {
//         return this;
//     }
//     sleep() {
//         return this;
//     }
// }

// const promiseClass = new PromiseTest();

// promiseClass.eat().eat().eat();

// // try {
// //     throw new Error("I am broken");
// // } catch (ttt) {
// //     console.error(ttt);
// // }

// function addEvenNumbers(n) {
//     let result = 0;

//     // for (let i = n; i > 0; i -= 2) {
//     //     console.log(n, i);
//     //     result += i;
//     //     // every even number divided by 2 is equals to 0
//     // }

//     // for (let i = 0; i <= n; i++) {
//     //     // every even number divided by 2 is equals to 0
//     //     console.log(i, "modulus", i % 2);
//     //     const isEven = i % 2 === 0;
//     //     //modulus - % -  4/2 = 2 rem 0
//     //     //modulus - % -  5/2 = 2 rem 1

//     //     // 0 1 2 3 4 5 6 7 8 9 10
//     //     if (isEven) {
//     //         console.log("isEven", n, i);

//     //         result += i; // 2 4 6 8 10
//     //     }
//     // }

//     for (let i = 0; i <= n; i += 2) {
//         result += i;
//     }

//     return result;
// }

// console.log("addEvenNumbers", addEvenNumbers(10));

// function addListEnds(arr) {
//     // get first item in arr
//     //get last item in array
//     // add the numbers together

//     // index

//     const index0 = arr[0];
//     const indexLast = arr[arr.length - 1];

//     const sum = index0 + indexLast;

//     return sum;
// }

// console.log("addListEnds", addListEnds([1, 2, 3, 4, 5])); // expecting 6 as result

function dashingNumbers(num) {
    return `${num}`.split("").join("-");
}

console.log("dashingNumbers", dashingNumbers(12345));
// 12345  ['1', '2', '3', '4', '5']

function convertToTitleCase(str) {
    // split str seperated by space
    //loop the split string array
    //get index 0 of each iteration and capitalize
    // return final
    const split = str.split(" ");
    //['hello', 'world']
    const final = split.map((item) => {
        console.log(item[0]);
        const firstLetter = item[0];
        const others = item.slice(1);

        return firstLetter.toUpperCase() + others;
    });
    //['Hello', 'World']

    return final.join(" ");
    // str.UpperCase(0)
}

console.log("convertToTitleCase =>", convertToTitleCase("hello world"));
//https://programiz.pro/community-challenges/javascript
// https://www.jschallenger.com/
