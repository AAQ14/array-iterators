console.log("array iterators lesson")

//splice take a specific data type
//push take any type to add it in the array
//for each is a method for the arrays like the others (push, splice, slice,. ..)

const myNumbers = [1, 2, 3, 4]


console.log(myNumbers)

//for each iterats over the elements on the array
//its called call back function
// myNumbers.forEach(function(){
//     console.log("mohd")
// })

myNumbers.forEach(function (num) {
    console.log(num)
})

//.map : its an array itertor method
//map returns a new array of the same size
const riyalPrices = myNumbers.map(function (num) {
    if (num > 2) {
        return num * 10
    }
})
console.log(riyalPrices)



const movieRating = [8.8, 9.0, 8.6, 4, 7.3]



/* the difference between this and map if i write on map method return
  true it will return true but filter will return the value when i write true*/
const goodMovies = movieRating.filter(function (oneRating) {
    if (oneRating > 8) {
        return "true"
    }
})

console.log(goodMovies)


//val "", "ab", 3
let val = 0
if(val){
    console.log("truthy")
}else{
    console.log("falsy")
}

const movies = [
    {
        title: "Inception",
        year: 2010,
        rating: 8.8
    },
    {
        title: "The Dark Knight",
        year: 2008,
        rating: 9.0
    },
    {
        title: "Interstellar",
        year: 2014,
        rating: 8.6
    },
    {
        title: "Parasite",
        year: 2019,
        rating: 8.6
    },
    {
        title:"Fast And Furious",
        year: 2001,
        rating: 7.3
    }
]

const goodMoviesObjects = movies.filter(function(oneMovie){
    if(oneMovie.rating > 8){
        return false
    }else {
        return true
    }
})

console.log(goodMoviesObjects)




// exercise 1: given the following array of items in our shopping cart return only the items that ship to Bahrain:
const shoppingCart = [
    {
        name: "Laptop",
        price: 1200,
        shipsToBahrain: true
    },
    {
        name: "Smartphone",
        price: 800,
        shipsToBahrain: false
    },
    {
        name: "Headphones",
        price: 150,
        shipsToBahrain: true
    },
    {
        name: "Smartwatch",
        price: 300,
        shipsToBahrain: false
    }
];
// Bonus: now only return the elements that ship to Bahrain and cost less than 500 BHD
// console.log() your result here:
//find will give the first element that match the condition

const shippToBarain = shoppingCart.filter(function(item){
    // if(items.shipsToBahrain === true && items.price <500){
    //     return true
    // }
    return item.price < 500 && item.shipsToBahrain === true 
})

console.log(shippToBarain)

const shipToBahrain = shoppingCart.findIndex(oneItem => oneItem.price<500)
console.log(shipToBahrain)



//function decleration
//can call before we define it
function introduceSelf(){
return "my name is amna"
}
console.log(introduceSelf())

//function expression
//can't be call before we define it 
const introduceSelf2 = function(){
    return "my name is amna"
}
console.log(introduceSelf2())


/*
Advanteges for Arrow expression functions
1- if i have one line of code i don't need{}
2-if i have one line of code the return is implicit (i don't need it)
3- if i have one parameter i don't need the parantheses
*/
//function expression cleaner way
// const introduceSelf3 = () => 
// {  return "my name is amna"}
// console.log(introduceSelf3())

const introduceSelf3 = name => "my name is " + name
console.log(introduceSelf3("amna:)"))


//every method means every element has to match the giving condition to be true
//some(): if 1 of the elements matches the condition. the returned value is true
//
const shoppingCartInvalid = shoppingCart.every((oneItem) => {return oneItem.price})
console.log(shoppingCartInvalid)

const shoppingCartInvalid2 = shoppingCart.some((oneItem) => {return oneItem.price})
console.log(shoppingCartInvalid)


/**
 * method that change the original array
 * shift()
 * unshift()
 * splice()
 * push()
 * pop()
 * 
 * other methd DON'T change the array
 * some()
 * filter()
 * map()
 * every()
 * find()
 * forEach()
 * slice()
 * findIndex()
 * indexOf()
 * //sort algorithms
 */

//sort method
const studentNames = ["mohamed", "zahraa", "yusif", "hasan", "ali"]
studentNames.sort()
console.log(studentNames)

//sorting numbers (ascending order)
//a-b if positive number result switch, and if negetaive don't switch
const myNums = [4,10,7,44,23,1,50,5]
myNums.sort(function(a,b){
    console.log("iteration")
    return a-b
})
// myNums.sort((a,b) => a-b)
console.log(myNums)
