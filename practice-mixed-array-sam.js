let userProfile = ["Cassie", 25, true, {city: "Seattle"},["reading", "swimming"]]; // Creates an array with mixed data types: a string, a number, a boolean, an object, and another array]
console.log(userProfile); // Prints the entire userProfile array to the console
console.log(userProfile[0], userProfile[4]); // Prints the first element (the string "Cassie") and the fifth element (the array ["reading", "swimming"]) of the userProfile array to the console
userProfile[1] = "26"; // Changes the second element of the userProfile array from the number 25 to the string "26" 
userProfile[5] = "running"; // Adds a new element at index 5 of the userProfile array with the value "running"
console.log(userProfile); // Prints the updated userProfile array to the console, which now includes the changes made to the second element and the new element at index 5.
