export function showPassByRefAndValue(
  setLogs: React.Dispatch<React.SetStateAction<string[]>>,
) {
  class Person {
    firstName: string;
    lastName: string;

    public constructor(firstName: string, lastName: string) {
      this.firstName = firstName;
      this.lastName = lastName;
    }
  }

  let logs = [];

  let testValue = "abc";
  let testArr = [1, 2, 3];
  let testObj = new Person("Mark", "A"); //{firstName: "Mark", lastName:"A"}

  logs.push("Begin Pass by Value & Reference Example")
  logs.push("Value Before: " + testValue);
  logs.push("Array Before: " + testArr);
  logs.push(
    "Object Before: firstName: " +
      testObj.firstName +
      ", lastName: " +
      testObj.lastName,
  );
  setLogs(logs);

  function testPassBy(value: string, arr: Array<number>, obj: Person) {
    value = "xyz";
    testArr = [4, 5, 6];
    testObj.lastName = "Angell";
  }

  testPassBy(testValue, testArr, testObj);

  logs.push("===");
  logs.push("Value After: " + testValue);
  logs.push("Array After: " + testArr);
  logs.push(
    "Object After: firstName: " +
      testObj.firstName +
      ", lastName: " +
      testObj.lastName,
  );
  setLogs(logs);
}
