//Exercise 1

const book = {
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    pages: 324,
    read: function() {
        console.log (`Currently reading ${this.title} by ${this.author}`);
    }
};

book.read();

//Exercise 2

function Animal(species, name, sound) {
    this.species = species;
    this.name = name;
    this.sound = sound;
    this.makeSound = function() {
        console.log (`${this.name} says ${this.sound}`);
    }
};

const animal1 = new Animal ("Dog", "Buddy", "Woof!");
const animal2 = new Animal ("Cat", "Zoey", "Meow!");
const animal3 = new Animal ("Duck", "Daffy", "Quack!");

animal1.makeSound();
animal2.makeSound();
animal3.makeSound();

//Excercise 3

function Student(name, grade, subject) {
    this.name = name;
    this.grade = grade;
    this.subject = subject;

    this.introduce = function() {
        console.log (`Hi, I am ${this.name}, studying ${this.subject} in grade ${this.grade}.`);
    };

    this.finishesSchoolYear = function() {
        if (this.grade < 12) {
            this.grade +=1;
            console.log (`${this.name} has moved to ${this.grade}`);
        } else {
            console.log (`Congrats, ${this.name} has graduated!`);
        }
    };
}

const student1 = new Student("Alicia", 10, "Biology");
const student2 = new Student("Steve", 11, "History");
const student3 = new Student("Charlie", 12, "Literature");

student1.introduce();
student1.finishesSchoolYear();

student2.introduce();
student2.finishesSchoolYear();

student3.introduce();
student3.finishesSchoolYear();

