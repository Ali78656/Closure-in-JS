function outerFunction(outerVariable) {
  return function innerFunction(innerVariable) {
    console.log("Outer Variable:", outerVariable);
    console.log("Inner Variable:", innerVariable);
  };
}

const newFunction = outerFunction("hello");
newFunction("world");

// async function fetchData() {
//   console.log("Fetching data...");
//   const response = await new Promise((resolve) =>
//     setTimeout(() => resolve("Data fetched!"), 2000)
//   );
//   console.log(response);
// }

// fetchData();
