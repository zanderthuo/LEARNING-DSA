// Write a function which takes in a string and returns counts of each character in the string.

/**
 * 1. Can I restate the problem in my own words?
 * - Count each character in a string
 * 2. What are the inputs that go into the problem?
 * - string
 * 3. What are the outputs that should come from the solution to the problem?
 * - object with character counts
 * 4. Can the outputs be determined from the inputs? In other words, do I have enough information to solve the problem? If not, what is missing?
 * 5. How should I label the important pieces of data that are a part of the problem?
 */


// function charCountInString(str) {
//     // make object to return at end
//     let result = {};
//     // loop over string, for each character..
//     for(let i = 0; i < str.length; i++) {
//         let char = str[i].toLowerCase();
//         // if char is a number/letter AND is a key in object, add one to count
//         if(/[a-z0-9]/.test(char)) {
//             if(result[char] > 0) {
//                 result[char]++;
//             } else {
//                 result[char] = 1;
//             }
//         }
//     }
//         // if char is a number/letter AND not in object, add it to the object and set value to 1
//         // if char is something else (space, period, etc.) don't do anything
//     // return object at end
//     return result;
// }


// function charCountInString(str) {
//     let result = {};
//     for (let char of str.toLowerCase()) {
//         if (/[a-z0-9]/.test(char)) {
//             result[char] = (result[char] || 0) + 1;
//         }
//     }
//     return result;
// }

const charCountInString = (str) => {
    let result = {};
    for (let char of str) {
        let code = char.charCodeAt(0);

        // check if char is a letter or number
        if (
            (code >= 48 && code <= 57) ||   // 0-9
            (code >= 65 && code <= 90) ||   // A-Z
            (code >= 97 && code <= 122)     // a-z
        ) {
            char = char.toLowerCase();
            result[char] = (result[char] || 0) + 1;
        }
    }
    return result;
};


console.log(charCountInString("Hello I want to call you!!!!!")) // { a: 3 }
console.log(charCountInString("phone number")) // { h: 1, e: 1, l: 2, o: 1 }
// console.log("my phone number is 098989") // {}
// console.log("Hello hi") // {}
// console.log("") // {}
// console.log(111) // {}