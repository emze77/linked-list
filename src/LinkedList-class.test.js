import LinkedList from "./LinkedList-class.js";

describe("LinkedList", () => {



  it("should create new instance when assigned to a variable.", () => {
    const foo = new LinkedList
    expect(foo).toBeInstanceOf(LinkedList)
  })

  it("should append a new Node with corresponding method", () => {
    const foo = new LinkedList
    foo.append("a")
    foo.append("b")
    expect(foo.start.nextNode.value).toBe("a")
    expect(foo.start.nextNode.nextNode.value).toBe("b")
  })

  it("should append a large numbers of nodes in correct order", () => {
    const foo = new LinkedList

    for (let index = 0; index < 100; index++) {
      foo.append(index)
    }

    let cursor = foo.start
    let times = 100
    while (times !== 0) {
      cursor = cursor.nextNode
      times--
    }

    expect(cursor.value).toBe(99)
  })

  it("should prepend a new Node with corresponding method", () => {
    const foo = new LinkedList
    foo.append("a")
    foo.append("b")
    foo.prepend("c")
    expect(foo.start.nextNode.value).toBe("c")
    expect(foo.start.nextNode.nextNode.nextNode.value).toBe("b")
  })

  it("should count the nodes with corresponding method", () => {
    const foo = new LinkedList
    let times = 50
    while (times !== 0) {
      foo.append("bar")
      times--
    }
    foo.prepend("baz")
    expect(foo.size()).toBe(51)
  })

  it("should return value of head with corresponding method", () => {
    const foo = new LinkedList
    foo.append("bar")
    foo.append("baz")
    expect(foo.head()).toBe("bar")
  })

  it("should return 'undefined' when .head is called and list is empty", () => {
    const foo = new LinkedList
    expect(foo.head()).toBeUndefined()
  })

  it("should return value of tail with corresponding method", () => {
    const foo = new LinkedList
    foo.append("bar")
    foo.append("baz")
    foo.append("qux")
    expect(foo.tail()).toBe("qux")
  })

  it("should return 'undefined' when .tail is called and list is empty", () => {
    const foo = new LinkedList
    expect(foo.tail()).toBeUndefined()
  })





})