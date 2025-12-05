// Question NO 1
let firstName = prompt("Enter First Name");
let lastName = prompt("Enter Last Name");
let fullName = firstName + " " + lastName;
alert("Welcome : " + fullName);

// Question NO 2
let mobileName = prompt("Enter your favorite mobile phone model");
let count = mobileName.length;
document.writeln("My favorite phone is: " + mobileName + "<br>");
document.writeln("Length of string: " + count + "<br>");

// Question NO 3
let word = "Pakistani";
let r = word.indexOf("n");
document.writeln("<br>String: " + word + "<br>");
document.writeln("Index of 'n': " + r + "<br><br>");

// Question NO 4
let h = "Hello World";
let e = h.lastIndexOf("l");
document.writeln("<br>String: " + h + "<br>");
document.writeln("Last index of 'l': " + e + "<br><br>");

// Question NO 5
let s = word.charAt(3);
document.writeln("<br>String: " + word + "<br>");
document.writeln("Character at index 3: " + s + "<br><br>");

// Question NO 6
let first = prompt("Enter First Name");
let last = prompt("Enter Last Name");
let u = first.concat(last);
alert(`Welcome : ${u}`);

// Question NO 7
let place = "Hyderabad";
document.writeln("City: " + place + "<br>");
let o = place.replace("Hyder", "Islam");
document.writeln("After replacement: " + o + "<br><br>");

// Question NO 8
var message = "Ali and Sami are best friends. They play cricket and football together";
var i = message.replaceAll("and", "&");
document.writeln(m + "<br><br>");

// Question NO 9
let str = "472";
let l = typeof str;
document.writeln("Value: " + str + "<br>");
document.writeln("Type: " + l + "<br>");
num = Number(str);
let t = typeof num;
document.writeln("Value: " + num + "<br>");
document.writeln("Type: " + t + "<br><br>");

// Question NO 10
let askUser = prompt("Enter any dryfruit name");
document.writeln("User input: " + askUser + "<br>");
let p = askUser.toUpperCase();
document.writeln("Upper case: " + p + "<br><br>");

// Question NO 11
let askInput = prompt("Enter any Programming Language name");
document.writeln("User input: " + askInput + "<br>");
let x = askInput.charAt(0).toUpperCase() + askInput.slice(1).toLowerCase();
document.writeln("Title case: " + x + "<br><br>");

// Question NO 12
let number = 35.36;
document.writeln("Number: " + number + "<br>");
let v = number.toString().split(".").join("");
document.writeln("Result: " + v + "<br><br>");

// Question NO 13
let username = prompt("Enter your username");
if (username.includes("@")) {
    let userinput = prompt("Please enter a valid username");
    alert("Your username is : " + userinput);
} else if (username.includes(".")) {
    let userinput = prompt("Please enter a valid username");
    alert("Your username is : " + userinput);
} else if (username.includes(",")) {
    let userinput = prompt("Please enter a valid username");
    alert("Your username is : " + userinput);
} else if (username.includes("!")) {
    let userinput = prompt("Please enter a valid username");
    alert("Your username is : " + userinput);
} else {
    alert("Your username is : " + username);
};

// Question NO 14
let a = ["cake", "apple pie", "cookie", "chips", "patties"];
var m = prompt("Welcome to ABC Bakery. What do you want to order sir/ma'am?");
var find = false;
for (var j = 0; j < a.length; j++) {
    if (a[j] === m.toLowerCase()) {
        document.writeln(m.toLowerCase() + " is <b>available</b> at index " + j + " in our bakery<br><br>");
        find = true;
        break;
    }
}
if (!find) {
    document.writeln("We are sorry. " + m + " is <b>not available</b> in our bakery<br><br>");
};

// Question NO 15
let password = prompt("Enter password");
let check = false;
let done = false;

if (password.length >= 6) {
    if (isNaN(password[0])) {
        for (let y = 0; y < password.length; y++) {
            let r = password[y];
            if (!isNaN(r)) {
                check = true;
            } else {
                done = true;
            }
        }
    }
};

if (check && done && isNaN(password[0]) && password.length >= 6) {
    alert("Your password is valid");
} else {
    alert("Your password is not valid");
    let again = prompt("Please enter a valid password");
    alert("Your password is valid");
};

// Question NO 16
var university = "University of Karachi";
var b = university.split("");
for (let z = 0; z < b.length; z++) {
    document.writeln(b[z] + "<br><br>");
};

// Question NO 17
let user = prompt("Enter Any Place Name");
let w = user[user.length - 1];
document.writeln("User input: " + user + "<br>");
document.writeln("Last character of input: " + w + "<br><br>");

// Question NO 18
let c = "the quick brown fox jumps over the lazy dog";
let d = c.split("the").length - 1;
document.writeln(d + "<br>");