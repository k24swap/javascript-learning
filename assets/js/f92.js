// file no - 1

// How javascript code executes

/*

1) Comilation Phase 

( Tokeniation -> Parsing -> code generated )
Tokenization: We break down our code into small parts so that it can be parsed into your 
required syntax.
Parsing - converts these small tokens into a syntax tree AST [Abstarct syntax tree]
Code Generation - After parsing the code is generated with the help of 
the Abstarct syntax tree.

  => ( Early Error Checking )
  Before execution of our code the Js checks for any syntax error in our code.

  => ( Determining Appropriate Scope for Variables ) - Scope of variables are defined
  So the Js looks for all the varaiables and function and then determine if 
  there scope is global scope or local scope.


2) Code Execution Phase

In Js the code executes inside execution context.

  => Global Execution Context

    In Js the first execution context that is created is know as global execution context.

    => Global Memory [ Creation Phase ]
      In this Javascript create's a global memory in which 
      the global variable & functions are defined based on the way they are 
      declared like var (undefined), let & const (uninitialised).

    => Code Execution Phase
      In this javascript executes the code and shows the result on the console
      or as per our need.


  => Local Execuion Context


  
1) Comilation Phase ( Tokeniation -> Parsing -> code generated )
2) ( Early Error Checking ) & ( Determining Appropriate Scope for Variables & Functions )
3) Global Execution Context
4) ( Global Memory Creation Phase )
5) ( Code Execution Phase )   

 */





console.log(this);
console.log(window);


/* Var Case

Hoisting: Variables declared with var are hoisted to the top of their scope. 
This means the declaration of var firstName is moved to the top of the code 
during the compilation phase.

However, only the declaration is hoisted, not the initialization.

Execution: During the console.log(firstName); call, 
the variable firstName is already declared (hoisted), 
but it is initialized with undefined because the assignment happens later.

Therefore, console.log(firstName); prints undefined. */


console.log(firstName);
var firstName = "Harshit";
console.log(firstName);




/* let & const Case

Hoisting with TDZ: Variables declared with let (and const) are also hoisted, 
but they remain uninitialized until the execution reaches their declaration. 
This uninitialized period is called the temporal dead zone (TDZ).

Accessing the variable during the TDZ causes a ReferenceError.

Execution: When console.log(firstName); is executed, 
the variable firstName is still in the TDZ because 
the interpreter has not yet reached the 
let firstName = "Harshit"; declaration.

As a result, this code throws a ReferenceError. 
Uncaught ReferenceError: Cannot access 'LastName' before initialization */


console.log(LastName);
let LastName = "Harshit";
console.log(LastName);