/*  1. Question: Is it raining outside?

- If the answer is "yes," print "Take an umbrella."

- If the answer is "no," print "Enjoy the sunshine." */



var rain = false


if(rain){
    console.log("take the umberlla")
}
else{
    console.log("Enjoy the sun light")
}

console.log("---------------------------------------------------")


/*  2. Question: Did you finish your homework?

- If the answer is "yes," print "Great job!"

- If the answer is "no," print "Finish your homework before playing */

console.log("2. Question: Did you finish your homework? ")

var homework = true 

if(homework){
    console.log("Great job!")
}
else{
    console.log("Finish your homework before playing")
}

console.log("---------------------------------------------------")

/* 
 3. Question: Are there any cookies left?

 - If the answer is "yes," print "Would you like a cookie?"

 - If the answer is "no," print "Time to bake more cookies." */

 var cookies = true 

 if(cookies ){
    console.log(" would you like a cookies ")
 }
 else{
    console.log("time to bake more cookies ")
 }

console.log("---------------------------------------------------")

/* 
 1. Question: What is the color of the traffic light?

- If the answer is "red," print "Stop."

- If the answer is "yellow," print "Get Ready"

- If the answer is "green," print "Go." */

var color = "red" 

if (color == "red"){
    console.log("Stop")
}
if (color == "green"){
    console.log("GO")
}
if (color == "yellow"){
    console.log("Get ready ")
}
else{
    console.log("invalid color ")
}

console.log("---------------------------------------------------")

/* 
2. Question: What is the season of the year?

- If the answer is "spring," print "Enjoy the blooming flowers."

- If the answer is "summer," print "Have fun in the sun."

- If the answer is "autumn" or "fall," print "Admire the colorful leaves."

- If the answer is "winter," print "Bundle up and stay warm." */

var  season = "winter"

if(season === "spring"){
    console.log(" Enjoy the blooming flower ")
}
else if(season === "summer"){
    console.log(" have fun with sun")
}
else if(season === "autumn" || season === "fall"){
    console.log("Admire the colorful leaves ")
}
else if(season === "winter"){
    console.log("Bundle up and stay warm")
}

/* var season = "winter";

if (season === "spring") {
    console.log("Enjoy the blooming flowers.");
} else if (season === "summer") {
    console.log("Have fun in the sun.");
} else if (season === "autumn" || season === "fall") {
    console.log("Admire the colorful leaves.");
} else if (season === "winter") {
    console.log("Bundle up and stay warm.");
} */
console.log("---------------------------------------------------")

    var score = 70 
    if (score < 50 ){
        console.log("you need to improve ")
    }

    else if (score >= 50 && score <= 70 ){
        console.log("Good job")
    }

    else  if(score > 70 && score <= 100 ){
        console.log("very good")
    }


console.log("---------------------------------------------------")

    var number = 2 

    if(number % 2 == 0){
        console.log("Even number ")
    }
    else{
        console.log("Odd number")
    }

    var d = "a"

    if(d == "a" || d == "e" || d == "i" || d == "o" || d =="u" || d == "A " || d == " E" || d == "I "|| d == "O "|| d == " U"){
        console.log(" it is a vowel ")
    }
    else{
        console.log(" it is a consonant")
    }