import Node from "./Node-class.js";

export default class LinkedList {

  start = { nextNode: null }

  #moveCursorTo(index) {
    let cursor = this.start
    for (let counter = 0; counter <= index; counter++) {
      cursor = cursor.nextNode
    }
    return cursor
  }

  append(value) {
    const node = new Node(value)
    let cursor = this.start

    while (cursor.nextNode !== null) {
      cursor = cursor.nextNode
    }

    cursor.nextNode = node
  }

  prepend(value) {
    const existing = { ...this.start.nextNode }
    const prepending = { nextNode: { nextNode: existing, value: value } }
    this.start = prepending
  }

  size() {
    let counter = 0
    let cursor = this.start

    while (cursor.nextNode !== null) {
      cursor = cursor.nextNode
      counter++
    }

    return counter
  }

  head() {
    return this.start.nextNode?.value
  }

  tail() {
    let cursor = this.start

    while (cursor.nextNode !== null) {
      cursor = cursor.nextNode
    }

    return cursor.value
  }

  at(index) {
    return this.#moveCursorTo(index).value
  }






}

