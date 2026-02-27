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

  #moveCursorToEnd() {
    let cursor = this.start
    while (cursor.nextNode !== null) {
      cursor = cursor.nextNode
    }
    return cursor
  }

  append(value) {
    const node = new Node(value)
    const cursor = this.#moveCursorToEnd()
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

  tail() {
    return this.start.nextNode?.value
  }

  head() {
    const cursor = this.#moveCursorToEnd()
    return cursor.value
  }

  at(index) {
    if (!Number.isInteger(index) || index < 0) {
      throw new Error('Input of .at() is not a positive integer!')
    }

    if (index >= this.size()) {
      return undefined
    } else {
      return this.#moveCursorTo(index).value
    }
  }

  pop() {
    const headValue = this.#moveCursorToEnd().value
    const secondLast = this.#moveCursorTo(this.size() - 2)
    secondLast.nextNode = null
    return headValue
  }

  contains(value) {
    let cursor = this.start
    while (cursor.nextNode !== null) {
      if (cursor.value === value) return true
      cursor = cursor.nextNode
    }
    return false
  }

  findIndex(value) {
    let cursor = this.start.nextNode
    let counter = 0

    while (cursor !== null) {
      if (cursor.value === value) return counter
      counter++
      cursor = cursor.nextNode
    }
    return -1
  }

  toString() {
    if (this.size() === 0) return ""

    let cursor = this.start.nextNode
    let string = ""

    while (cursor !== null) {
      string += ` ( ${cursor.value} ) ->`
      cursor = cursor.nextNode
    }

    string += " null"
    return string
  }










}

