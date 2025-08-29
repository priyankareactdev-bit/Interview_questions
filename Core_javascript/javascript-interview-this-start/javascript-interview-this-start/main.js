// What will be logged here?

// Task 1
// function getItem() {
//   console.log(this);
// }

// getItem();

// Task 2
// const item = {
//   title: "Ball",
//   getItem() {
//     console.log("this", this);
//   },
// };

// item.getItem();

// Task 3
// class Item {
//   title = "Ball";
//   getItem() {
//     function someFn() {
//       console.log("this", this);
//     }
//     someFn();
//   }
// }

// const item = new Item();
// item.getItem();


// Task 4:


// class Item {
//     title = "Ball";
//     getItem() {
//         const _this=this;
//       function someFn() {
//         console.log("this", _this);
//       }
//       someFn();
//     }
//   }
  
//   const item = new Item();
//   item.getItem();