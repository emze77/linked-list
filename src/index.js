import LinkedList from "./LinkedList-class.js";

const foo = new LinkedList
foo.append("a")
foo.append("b")
foo.prepend("c")
const lastHeadValue = foo.pop()
console.log(lastHeadValue)


// console.log(JSON.stringify(foo.start, null, 2))

