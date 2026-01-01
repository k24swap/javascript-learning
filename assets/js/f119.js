// file no - 27


// DOM Tutorial
// how to get dimensions of an element


const my_section_todo = document.querySelector(".section-todo");

const info = my_section_todo.getBoundingClientRect();

console.log(info);
/*

DOMRect {x: 50.296875, y: 48.1875, width: 905.390625, height: 393.46875, top: 48.1875, …}
bottom: 441.65625
height: 393.46875
left: 50.296875
right: 955.6875
top: 48.1875
width: 905.390625
x: 50.296875
y: 48.1875

*/

console.log(`Width: ${my_section_todo.getBoundingClientRect().width} \n
Height: ${my_section_todo.getBoundingClientRect().height} \n
Top: ${my_section_todo.getBoundingClientRect().top} \n
Right: ${my_section_todo.getBoundingClientRect().right} \n
Bottom: ${my_section_todo.getBoundingClientRect().bottom} \n
Left: ${my_section_todo.getBoundingClientRect().left} \n`);
