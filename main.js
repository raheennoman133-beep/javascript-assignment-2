var age = "15";
var visits = "11";
var birthYear = "2010";
var visitorName = "monika";
var productName = "chocolate";
var productQuantity = "5 boxes";

alert("I am " + age + " years old.");
alert("you've visited this site for " + visits + " times.")
alert("i born in " + birthYear + " .")
alert("ms. " + visitorName + " you have ordered " + productQuantity + " of " + productName + " from our store.")



var age = 15, visits = 11, birthYear = 2010;

var legalVariableNames = "Legal variable names:\n" +
  "1) myVar\n" +
  "2) $money\n" +
  "3) _name\n" +
  "4) age1\n" +
  "5) user_123";

var illegalVariableNames = "Illegal variable names:\n" +
  "1) 1stName (starts with number)\n" +
  "2) my-var (hyphen not allowed)\n" +
  "3) var (reserved keyword)\n" +
  "4) my variable (spaces not allowed)\n" +
  "5) @name (special characters not allowed)";

alert("Rules for naming JS variables");
alert("a) Variable names can only contain letters, numbers, $ and _.\nFor example: $my_1stVariable");

alert("b) Variables must begin with a letter, $ or _.\nFor example: $name, _name or name");

alert("c) Variable names are case sensitive");

alert("d) Variable names should not be JS keywords");

alert(legalVariableNames);

alert(illegalVariableNames);
alert("Declared variables in one statement:\nage = " + age + ", visits = " + visits + ", birthYear = " + birthYear);
