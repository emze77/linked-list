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


})