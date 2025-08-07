//methods and properties inside the class
const cat1 = {
    name: "linx",
    age: 2,
    speak: function(){
        console.log("Meow" + " " + this.name)
    }
}

const cat2 = {
    name: "omar's cat",
    age: 2,
    speak: function(){
        console.log("Meow")
    }
}

console.log(cat1.speak())

class Cat{
    
    //properties

    //construtor
    constructor(nameParam, ageParam){
        console.log("constuctor called, creating a cat...")
        // console.log("cat name: "+ name + ", cat age: " + age)

        this.name = nameParam
        this.age= ageParam
    }

    //method

    speak(){
        console.log("MEOW ")
    }
}

//creating an object of the class

const cat4 = new Cat("linx2", 4)
console.log(cat4)
cat4.speak()

const cat5 = new Cat("loe", 2)
console.log(cat5)

const myName = "amna"

console.log(myName.charAt(1))
const name2 = new String("abdulla")

console.log(name2)

console.log([1,2,3,4].length)


class Enemy{
    constructor(health, attackPower){
        this.health = health
        this.attackPower = attackPower
    }

    takeDamage(damage){
        this.health -= damage
    }
}

class Goomba extends Enemy{
    constructor(){
        super(2,3)
    }
}

const g = new Goomba()
console.log(g)


// exercise 1: create a class called Student with
// 1. properties name, course that should be provided when we create the object instance
// 2. method introduceYourself that console.logs() the following "Hello my name is [name] and I am taking [course]."
// 3. BONUS: add 1 additional property for provider but this property should be the same for all students and should be set to "General Assembly" by default.

class Student {

   static provider = "General Assembly"

    cnstructor(myName, course, provider ){
        this.myName = myName
        this.course = course
        this.provider = provider

    }

    print(){
      console.log("my name is: " + myName + "I am taking: " + course )  
    }
}

const student1 = new Student("yusif", "software engineering")
const student2 = new Student("kareem", "software engineering")

console.log(student1)
console.log(student2)

console.log(Student.provider)

