import Node from "./Node-class.js";

export default class LinkedList {

  start = { nextNode: null }

  append(value) {
    const node = new Node(value)
    // one more ".nextNode" until value is null
    let cursor = this.start

    while (cursor.nextNode !== null) {
      cursor = cursor.nextNode
    }

    cursor.nextNode = node
  }

  prepend(value) {
    // const node = new Node(value);
    const existing = { ...this.start.nextNode }
    const newBeginning = { nextNode: { nextNode: existing, value: value } }
    this.start = newBeginning
  }

}


/*
How does a LinkedList look like??

{
  value: "a",
  nextNode: {
    value: "b",
    nextNode: {
      value: "c", 
      nextNode: {
      }
    }
  }
}



*/