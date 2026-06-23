//  const heading=React.createElement("h1",{id:"heading"},"Hello world from React");
//     const root=ReactDOM.createRoot(document.getElementById("root"));
//     root.render(heading)

// if i want to create some nested div,Parent-child relationship

{
  /* <div id="parent">
 <div id="child">
    <h1>I am h1 tag</h1>
    <h1>I am h1 tag</h1>
 </div>
</div> */
}

//React.createElementr creates an object and the browser understands.

// const parent = React.createElement(
//   "div",
//   { id: "parent" },
//   React.createElement(
//     "div",
//     { id: "child" },
//     React.createElement("h1", {}, "I'm an h1 tag"),
//   ),
// );

// console.log(parent);

// const root = ReactDOM.createRoot(document.getElementById("root"));

// root.render(parent);

//suppose i want to create siblings now

{
  /* <div id="parent">
 <div id="child">
    <h1>I am h1 tag</h1>
    <h2>I am h1 tag</h2>
 </div>
</div>  */
}



// const parent = React.createElement(
//   "div",
//   { id: "parent" },
//   React.createElement(
//     "div",
//     { id: "child" },
//     [React.createElement("h1", {}, "I'm an h1 tag"),React.createElement("h2", {}, "I'm an h2 tag")],// convert the third argument into array of children
//   ),
// );

// console.log(parent);

// const root = ReactDOM.createRoot(document.getElementById("root"));

// root.render(parent);




///// As we go on the code becomes very complicated,therefore there is something called JSX


/////////everything that we write in react renders inside the root also,rest in html page we can add anything like normal html that is why react is called library since it can be applied to a small part of code also.
