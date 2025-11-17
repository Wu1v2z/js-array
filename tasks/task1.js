//Функція filterAdults приймає масив об'єктів, що представлє людей (з полями name та age),
//вам потрібно написати код, який повертає новий масив, який містить лише тих людей, чий вік більше або дорівнює 18.
function filterAdults(people) {
  let result = []; // Новий масив для дорослих

  // Перебираємо всіх людей масиву
  for (let i = 0; i < people.length; i++) {
    const person = people[i];

    // Перевіряємо вік
    if (person.age >= 18) {
      result.push(person); // Додаємо до результату
    }
  }

  return result;
}

module.exports = filterAdults;