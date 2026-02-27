import LinkedList from "./LinkedList-class.js";

let foo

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

describe("Test-function: appendListStringEntries", () => {

  beforeEach(() => {
    foo = new LinkedList
  })



  it("appends as many entries as given in parameter", () => {
    const counter = appendListStringEntries(50)
    expect(counter).toBe(50)
  })

  it("in an former empty list, the first entry is on index 0", () => {
    appendListStringEntries(1)
    expect(foo.start.nextNode.value).toBe("val-0")
  })

  it("appends a list of entries starting with value 'val-0', then 'val-1' and so on", () => {
    appendListStringEntries(5)
    expect(foo.start.nextNode.value).toBe("val-0")
    expect(foo.start.nextNode.nextNode.value).toBe("val-1")
  })

})

describe("LinkedList", () => {

  beforeEach(() => {
    foo = new LinkedList
  })

  it("creates new instance when assigned to a variable.", () => {
    expect(foo).toBeInstanceOf(LinkedList)
  })

  it("appends a new Node with corresponding method", () => {
    appendListStringEntries(3)
    expect(foo.start.nextNode.value).toBe("val-0")
    expect(foo.start.nextNode.nextNode.value).toBe("val-1")
  })

  it("appends a large numbers of nodes in correct order", () => {

    appendListStringEntries(50)
    const cursor = moveCursorTo(30)

    expect(cursor.value).toBe(`val-${30}`)
  })

  it("prepends a new Node with corresponding method", () => {
    appendListStringEntries(5)
    foo.prepend("val-prepended")
    cursor_0 = moveCursorTo(0)
    cursor_2 = moveCursorTo(2)

    expect(cursor_0.value).toBe("val-prepended")
    expect(cursor_2.value).toBe("val-1")
  })

  it("counts the nodes with corresponding method", () => {
    appendListStringEntries(1300)
    foo.prepend("baz")
    expect(foo.size()).toBe(1301)
  })

  it("returns value of head with corresponding method", () => {
    appendListStringEntries(10)
    expect(foo.head()).toBe("val-9")
  })

  it("returns 'undefined' when .head is called and list is empty", () => {
    expect(foo.head()).toBeUndefined()
  })

  it("returns value of tail with corresponding method", () => {
    appendListStringEntries(40)
    expect(foo.tail()).toBe("val-0")
  })

  it("returns 'undefined' when .tail is called and list is empty", () => {
    expect(foo.tail()).toBeUndefined()
  })

  it("returns value of node which index is called with at-method", () => {
    appendListStringEntries(5)
    expect(foo.at(1)).toBe("val-1")
    expect(foo.at(3)).toBe("val-3")
  })

  it("throws an Error, when index of the at-method isn't a positive integer", () => {
    appendListStringEntries(5)
    expect(() => foo.at(-4)).toThrow()
    expect(() => foo.at([2, 4])).toThrow()
    expect(() => foo.at({ number: 2 })).toThrow()
    expect(() => foo.at()).toThrow()
    expect(() => foo.at(null)).toThrow()
  })

  it("returns 'undefined' when index in at-method higher then list-size", () => {
    appendListStringEntries(5)
    expect(foo.at(5)).toBeUndefined()
  })

  it("remove head node with pop-method", () => {
    appendListStringEntries(10)
    foo.pop()
    expect(foo.size()).toBe(9)
    expect(foo.at(8)).toBe("val-8")
  })

  it("returns current head value with pop-method", () => {
    appendListStringEntries(5)
    expect(foo.pop()).toBe("val-4")
  })

  it("returns 'undefined' when using pop-method on empty list", () => {
    expect(foo.pop()).toBeUndefined()
  })

  it("returns true if passed in value on contains-method is in the list", () => {
    appendListStringEntries(10)
    expect(foo.contains("val-8")).toBe(true)
  })

  it("returns false if passed in value on contains-method is not in the list", () => {
    appendListStringEntries(10)
    expect(foo.contains("baz")).toBe(false)
  })

  it("returns index of node containing given value by findIndex-method", () => {
    appendListStringEntries(20)
    expect(foo.findIndex("val-0")).toBe(0)
    expect(foo.findIndex("val-19")).toBe(19)
  })

  it("with multiple similar values in list, findIndex-method returns index of first", () => {
    foo.append("bar")
    foo.append("baz")
    foo.append("qux")
    foo.append("baz")
    expect(foo.findIndex("baz")).toBe(1)
  })

  it("returns -1 when given value of findIndex-method is not in the list", () => {
    appendListStringEntries(10)
    expect(foo.findIndex("baz")).toBe(-1)
    expect(foo.findIndex({ number: 1 })).toBe(-1)

  })

  it("prints LinkedList as strings with toString-method", () => {
    appendListStringEntries(2)
    expect(foo.toString()).toBe(" ( val-0 ) -> ( val-1 ) -> null")

    foo.append("baz")
    expect(foo.toString()).toBe(" ( val-0 ) -> ( val-1 ) -> ( baz ) -> null")
  })

  it("returns empty string when list is empty and toString-method is called", () => {
    expect(foo.toString()).toBe("")
  })






})