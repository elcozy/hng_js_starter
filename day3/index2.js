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
