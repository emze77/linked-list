import LinkedList from "./LinkedList-class.js";

let foo

// beforeAll(() => {
//   foo = new LinkedList
// })

function appendListStringEntries(times) {
  let testCounter = 0

  for (let index = 0; index < times; index++) {
    foo.append(`val-${index}`)
    testCounter++
  }

  return testCounter
}

function moveCursorTo(index) {
  let cursor = foo.start

  for (let counter = 0; counter <= index; counter++) {
    cursor = cursor.nextNode
  }

  return cursor
}

describe("LinkedList test-function: appendListStringEntries", () => {

  beforeEach(() => {
    foo = new LinkedList
  })

  it("should append as many entries as given in parameter", () => {
    const counter = appendListStringEntries(50)
    expect(counter).toBe(50)
  })

  it("should append a list of entries starting with value 'val-0', then 'val-1' and so on", () => {
    appendListStringEntries(5)
    expect(foo.start.nextNode.value).toBe("val-0")
    expect(foo.start.nextNode.nextNode.value).toBe("val-1")
  })

})



describe("LinkedList", () => {

  beforeEach(() => {
    foo = new LinkedList
  })

  it("should create new instance when assigned to a variable.", () => {
    expect(foo).toBeInstanceOf(LinkedList)
  })

  it("should append a new Node with corresponding method", () => {
    appendListStringEntries(3)
    expect(foo.start.nextNode.value).toBe("val-0")
    expect(foo.start.nextNode.nextNode.value).toBe("val-1")
  })

  it("should append a large numbers of nodes in correct order", () => {

    appendListStringEntries(50)
    const cursor = moveCursorTo(30)

    expect(cursor.value).toBe(`val-${30}`)
  })

  it("should prepend a new Node with corresponding method", () => {
    appendListStringEntries(5)
    foo.prepend("val-prepended")
    cursor_0 = moveCursorTo(0)
    cursor_2 = moveCursorTo(2)

    expect(cursor_0.value).toBe("val-prepended")
    expect(cursor_2.value).toBe("val-1")
  })

  it("should count the nodes with corresponding method", () => {
    appendListStringEntries(1300)
    foo.prepend("baz")
    expect(foo.size()).toBe(1301)
  })

  it("should return value of head with corresponding method", () => {
    appendListStringEntries(10)
    expect(foo.head()).toBe("val-0")
  })

  it("should return 'undefined' when .head is called and list is empty", () => {
    expect(foo.head()).toBeUndefined()
  })

  it("should return value of tail with corresponding method", () => {
    appendListStringEntries(40)
    expect(foo.tail()).toBe("val-39")
  })

  it("should return 'undefined' when .tail is called and list is empty", () => {
    expect(foo.tail()).toBeUndefined()
  })

  it("should return value of node which index is called with at-method", () => {
    foo.append("bar")
    foo.append("baz")
    foo.append("qux")
    foo.append("dig")
    foo.append("bat")
    expect(foo.at(1)).toBe("baz")
    expect(foo.at(3)).toBe("dig")
  })





})