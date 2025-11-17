// З масива людей(people) Вам потрібно знайти людину за іменем(name)
function findByName(people, name) {
  for (let i = 0; i < people.length; i++) {
    if (people[i].name === name) {
      return people[i]; // знайдено
    }
  }

  return undefined;  // Якщо нікого не знайдено
}

module.exports = findByName;