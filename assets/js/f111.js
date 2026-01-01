// file no - 19


// DOM Tutorial
// Deeply understand dom tree, 
    // root node, 
    // element nodes or child nodes, 
    // text nodes, 
    // comment nodes.


// document.getRootNode();
// document.getRootNode().childNodes[0];
// docuemnt.getRootNode().childNodes[0].childNodes[1];
// document.getRootNode().childNodes[0].childNodes[0].nextSibling.nextSibling;
// document.getRootNode().childNodes[0].childNodes[0].nextElementSibling;
// document.getRootNode().childNodes[0].childNodes[0].parentNode.parentNode;



// console.log(window.document);

console.dir(window.document);

console.log(`\n`);

/* Important

🔹 NodeList
✅ Can be static or live (depends on how it's obtained).
✅ Can contain element nodes, text nodes, and comment nodes.
✅ Returned by methods like:

document.querySelectorAll() (static NodeList)
childNodes (live NodeList)

*/

const myRootNode = document.getRootNode();
console.log(myRootNode);
/*
#document
<html>
  <head>...</head>
  <body>...</body>
</html>
*/

console.log(`\n`);

console.log(myRootNode.childNodes);
/* childNodes (live NodeList)
NodeList [html]
0: html
length: 1
*/

console.log(`\n`);

const HTMLElementNode = myRootNode.childNodes[0];
console.log(HTMLElementNode);
/*
 <html>
  <head>...</head>
  <body>...</body>
</html>
*/

console.log(`\n`);

// console.log(document.getRootNode().childNodes);

const HTMLElementNode_ChildNodes = document.getRootNode().childNodes[0].childNodes;
console.log(HTMLElementNode_ChildNodes);
/* childNodes (live NodeList)
NodeList(3) [head, text, body]
0: head
1: text
2: body
length: 3 
*/

console.log(`\n`);

const HTMLElementNode_ChildNodeHead = document.getRootNode().childNodes[0].childNodes[0];
console.log(HTMLElementNode_ChildNodeHead);
/*
<head>
    <title> Dom Deep Index </title>
    <script src="../assets/js/f111.js" defer=""></script>
  </head> 
*/

console.log(`\n`);

/* Use of nextSibling */

console.log(`Use of nextSibling \n`);
console.log(HTMLElementNode_ChildNodeHead.nextSibling);
/*
#text 
*/ 
console.log(HTMLElementNode_ChildNodeHead.nextSibling.nextSibling);
/*
<body>
    <div class="container">
      <h1> My Heading </h1> 
      <p> some useful information </p>
    </div>
</body>
*/ 

console.log(`\n`);

/* Use of nextElementSibling - means you can go directly from head element node to body element node
without going to text node in between*/

/* <head> ------> <body> */

console.log(`Use of nextElementSibling \n`);
console.log(HTMLElementNode_ChildNodeHead.nextElementSibling);
/*
<body>
    <div class="container">
      <h1> My Heading </h1> 
      <p> some useful information </p>
    </div>
</body>
*/ 

console.log(`\n`);

const HTMLElementNode_ChildNodeHead_childNodes = document.getRootNode().childNodes[0].childNodes[0].childNodes;
console.log(HTMLElementNode_ChildNodeHead_childNodes);
/* childNodes (live NodeList)
NodeList(5) [text, title, text, script, text]
0: text
1: title
2: text
3: script
4: text
length: 5 
*/

console.log(`\n`);

const headElementNode_childNodeTitle = document.getRootNode().childNodes[0].childNodes[0].childNodes[1];
console.log(headElementNode_childNodeTitle);
/*
<title> Dom Deep Index </title> 
*/

console.log(`\n`);

/* Use of parentNode */

console.log(`Use of parentNode \n`);
console.log(headElementNode_childNodeTitle.parentNode);

console.log(`\n`);

const headElementNode_childNodeTitle_childNodes = document.getRootNode().childNodes[0].childNodes[0].childNodes[1].childNodes;
console.log(headElementNode_childNodeTitle_childNodes);
/* childNodes (live NodeList)
NodeList [text]
0: text
length: 1
*/

console.log(`\n`);

const headElementNode_childNodeTitle_textNode = document.getRootNode().childNodes[0].childNodes[0].childNodes[1].childNodes[0];
console.log(headElementNode_childNodeTitle_textNode);
/*
 " Dom Deep Index " 
*/

console.log(`\n`);


// similarly we can traverse in body element node also which is child node of HTML

const HTMLElementNode_ChildNodeBody = HTMLElementNode_ChildNodes[2];
console.log(HTMLElementNode_ChildNodeBody);
/*
<body>
    <div class="container">
      <h1> My Heading </h1> 
      <p> some useful information </p>
    </div>
</body> 
*/

console.log(`\n`);

const HTMLElementNode_ChildNodeBody_childNodes = HTMLElementNode_ChildNodes[2].childNodes;
console.log(HTMLElementNode_ChildNodeBody_childNodes);
/*
NodeList(3) [text, div.container, text]
0: text
1: div.container
2: text
length: 3
*/

console.log(`\n`);

/* try a task get to <h1> heading then go to its 
parent node and then change the bg color and text color of it, also on its parent node if possible */

console.log(`Trying some new task \n`);

// const HTMLElementNode_ChildNodeBody_childNodeContainer = document.getRootNode().childNodes[0].childNodes[2].childNodes[1].childNodes[1].parentNode.parentNode;
const HTMLElementNode_ChildNodeBody_childNodeContainer = document.querySelector("h1").parentNode.parentNode;

HTMLElementNode_ChildNodeBody_childNodeContainer.style.backgroundColor = "#000";
HTMLElementNode_ChildNodeBody_childNodeContainer.style.color = "#fff";

console.log(HTMLElementNode_ChildNodeBody_childNodeContainer);

console.log(`\n`);


/* if you want then you can select body directly */

console.log(`if you want then you can select body directly \n`);

const body = document.body;
console.log(body);
/* 
<body style="background-color: rgb(0, 0, 0); color: rgb(255, 255, 255);">
    <div class="container">
      <h1> My Heading </h1> 
      <p> some useful information </p>
    </div>
</body>
*/

console.log(`\n`);



/* if you want then you can select head with querySelector() */

console.log(`if you want then you can select head with querySelector() \n`);

const head = document.querySelector("head");
console.log(head);
/* 
<head>
  <title> Dom Deep Index </title>
  <script src="../assets/js/f111.js" defer=""></script>
</head>
*/

const title = head.querySelector("title");
console.log(title);
/*
<title> Dom Deep Index </title> 
*/
console.log(title.childNodes);

console.log(`\n`);



/* if you want to select only the element nodes and not the text nodes */

console.log(`if you want to select only the element nodes and not the text nodes \n`);

const container = document.querySelector(".container");
console.log(container);
/* 
<div class="container">
  <h1> My Heading </h1> 
  <p> some useful information </p>
</div>
*/

console.log(container.children);
/*
HTMLCollection(2) [h1, p]
0: h1
1: p
length: 2 
*/

console.log(`\n`);
