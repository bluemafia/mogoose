import Person from "../models/Person.js";

/**
 * Create a new person
 */
export const createPerson = async (data) => {
  const person = new Person(data);
  return await person.save();
};

/**
 * Create multiple people
 */
export const createManyPeople = async (peopleArray) => {
  return await Person.create(peopleArray);
};

/**
 * Find people by name
 */
export const findPeopleByName = async (name) => {
  return await Person.find({ name });
};

/**
 * Find one person by favorite food
 */
export const findOneByFood = async (food) => {
  return await Person.findOne({ favoriteFoods: food });
};

/**
 * Find person by ID
 */
export const findPersonById = async (id) => {
  return await Person.findById(id);
};

/**
 * Add a food to person's favoriteFoods
 */
export const addFoodById = async (id, food) => {
  const person = await Person.findById(id);
  if (!person) throw new Error("Person not found");
  person.favoriteFoods.push(food);
  return await person.save();
};

/**
 * Update age by name
 */
export const updateAgeByName = async (name, age = 20) => {
  return await Person.findOneAndUpdate({ name }, { age }, { new: true });
};

/**
 * Remove person by ID
 */
export const removeById = async (id) => {
  return await Person.findByIdAndRemove(id);
};

/**
 * Remove many people by name
 */
export const removeManyByName = async (name) => {
  return await Person.deleteMany({ name });
};

/**
 * Chain query helpers example
 */
export const chainQuery = async (food, limit = 2) => {
  return await Person.find({ favoriteFoods: food })
    .sort({ name: 1 })
    .limit(limit)
    .select("-age");
};
