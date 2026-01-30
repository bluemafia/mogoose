import * as personService from "../services/personService.js";

/**
 * Run all operations to demo
 */
export const runDemo = async () => {
  try {
    const single = await personService.createPerson({
      name: "John",
      age: 30,
      favoriteFoods: ["pizza", "pasta"],
    });
    console.log("Created Person:", single);

    const many = await personService.createManyPeople([
      { name: "Alice", age: 25, favoriteFoods: ["salad", "sandwich"] },
      { name: "Bob", age: 28, favoriteFoods: ["steak", "burrito"] },
      { name: "Mary", age: 32, favoriteFoods: ["pasta", "burrito"] },
    ]);
    console.log("Created Many People:", many);

    const foundByName = await personService.findPeopleByName("Alice");
    console.log("Found by Name:", foundByName);

    const foundByFood = await personService.findOneByFood("burrito");
    console.log("Found by Food:", foundByFood);

    const updatedFood = await personService.addFoodById(
      single._id,
      "hamburger"
    );
    console.log("Added Food:", updatedFood);

    const updatedAge = await personService.updateAgeByName("Alice", 20);
    console.log("Updated Age:", updatedAge);

    const removed = await personService.removeById(single._id);
    console.log("Removed Person:", removed);

    const removedMany = await personService.removeManyByName("Mary");
    console.log("Removed Many:", removedMany);

    const chainResult = await personService.chainQuery("burrito");
    console.log("Chain Query:", chainResult);
  } catch (err) {
    console.error("Error in Demo:", err.message);
  }
};
