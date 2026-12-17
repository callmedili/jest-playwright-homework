const sorting = require("../../app");

describe("Books names test suit", () => {
  it("Books names should be sorted in ascending order", () => {
    expect(
      sorting.sortByName([
        "Гарри Поттер",
        "Властелин Колец",
        "Волшебник изумрудного города",
      ])
    ).toEqual([
      "Властелин Колец",
      "Волшебник изумрудного города",
      "Гарри Поттер",
    ]);
  });
  it("Should return 0 when names are equal", () => {
    expect(
      sorting.sortByName(["Harry Potter", "Harry Potter"])
    ).toEqual(["Harry Potter", "Harry Potter"]);
  });

  it("Should sort names regardless of letter case", () => {
    expect(
      sorting.sortByName(["zebra", "Apple", "banana"])
    ).toEqual(["Apple", "banana", "zebra"]);
  });
});
