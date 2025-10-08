// Your function should work like this:
function createGreeter(name) {
    return function() { 
        console.log("Hello, " + name + "!");
    };
}

const greetJohn = createGreeter("John");
greetJohn(); // Should output: "Hello, John!"

const greetMary = createGreeter("Mary");
greetMary(); // Should output: "Hello, Mary!"
