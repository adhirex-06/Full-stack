/* Variables */

/* var a = 10
var b = 20 
console.log(a+b) */

/* var price = 100 
var product  = "hotwheels "
var tax = 10

console.log(product)
var total = price + tax
console.log(total) */


/* var FruitName = "watermelon"
var count = 10 
var price = 20 
 var total = count * price 

 console.log(FruitName)
 console.log(total) */

// postincrement 

 var x = 5 

 console.log(x)

 var y = x++

 console.log(y)
 console.log(x)

// pre increment

 var a = 10 

 console.log(a)

 var b = ++a

 console.log(b)
 console.log(a)

//  function
console.log(" function ")

function  abc(){
    console.log("hello world")
}

function apple(){
    console.log("This is apple ")
}

abc()
apple()

// add variable using function 
console.log("Add variable using function")

var aa = 10
var bb = 10 

function add() 
{
    var t = aa + bb 

    console.log(t)
}
add()

// favourite Exercise

console.log("favourite Exercise")

var factor = " fahad "
var fplayer = "cristiano "
var fmovie = " kilukam"

function favourite()
{
    console.log("fav Actor :"+factor)
    console.log("fav Player:"+fplayer)
    console.log("Fav movie : "+fmovie)
}

favourite()

console.log("__________________________________________________________")
// area of square using function 

console.log("area of square using function ")

function area(len , bre){
    var a = len * bre
console.log("Area of the Square : "+ a)
}

area(10 , 12)


function aadd(v,m){

    return v+m
}

var total = aadd(10,20)
console.log(total)