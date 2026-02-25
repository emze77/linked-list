import Node from "./Node-class.js";

describe("Node Class", () => {

  it("should create new instance when assigned to a variable.", () => {
    const foo = new Node;
    expect(foo).toBeInstanceOf(Node)
  })

  it("should have a value property, which defaults to null", () => {
    const foo = new Node
    expect(foo.value).toBe(null)
  })

  it("value property can be set with first parameter", () => {
    const foo = new Node("bar");
    expect(foo.value).toBe("bar")
  })

  it("should have a nextNode property, which defaults to null", () => {
    const foo = new Node
    expect(foo.nextNode).toBe(null)
  })



})