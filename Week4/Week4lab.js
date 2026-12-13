const mongoose = require("mongoose");

const MONGO_URI = "mongodb://127.0.0.1:27017/Employee";

const PersonSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    age: Number,
    gender: String,
    salary: Number,
city: String
});

const Person = mongoose.model(
    "modelname",
    PersonSchema,
    "personCollection"
);

async function insertOne() {
    const doc1 = new Person({
        name: "NHQ",
        age: 32,
        gender: "Male",
        salary: 1234
    });

    const savedDoc = await doc1.save();

    console.log("One document inserted");
    console.log(savedDoc);
}
async function insertMany() {
    const manypersons = [
        { name: "SimonNHQ", age: 42, gender: "Male", salary: 3456 },
        { name: "NeeshaNN", age: 53, gender: "Female", salary: 1000 },
        { name: "MaryNHQ", age: 27, gender: "Female", salary: 5402 },
        { name: "MikeNJQ", age: 40, gender: "Male", salary: 4519 }
    ];

    const result = await Person.insertMany(manypersons);

    console.log("Many documents inserted");
    console.log(result);
}
async function findAll() {
    const docs = await Person.find({})
        .sort({ salary: 1 })
        .select('name salary age')
        .limit(5);

    console.log("Showing multiple documents");

    docs.forEach(doc => {
        console.log(doc.age, doc.name, doc.salary);
    });
}
async function findFemalesOver30() {
    const givenAge = 25;
    const docs = await Person.find({
        gender: "Female",
        age: { $gte: givenAge }
    })
    .sort({ salary: 1 })
    .select("name salary age")
    .limit(10);

    console.log(`Females aged ${givenAge} or above:`);

    docs.forEach(doc => {
        console.log(doc.age, doc.name, doc.salary);
    });
}
async function countDocuments() {
    const count = await Person.countDocuments();
    console.log("Total Documents Count:", count);
}
async function deleteManyPersons() {
    const result = await Person.deleteMany({
        age: { $gte: 45 }
    });
    console.log("Deleted documents:", result);
}
async function updateManyPersons() {
    const result = await Person.updateMany(
        { gender: "Female" },
        { salary: 5555 }
    );
    console.log("Update successful");
    console.log(result);
}
async function insertCityRecords() {
    const records = [
        { name: "Adam", age: 25, gender: "Male", salary: 3000, city: "London" },
        { name: "Sarah", age: 28, gender: "Female", salary: 4000, city: "Manchester" },
        { name: "John", age: 32, gender: "Male", salary: 5000, city: "London" }
    ];

    const result = await Person.insertMany(records);
    console.log("City records inserted");
    console.log(result);
}
async function findByCity() {
    const docs = await Person.find({ city: "London" });

    console.log("Employees living in London:");

    console.log(docs);
}
async function main() {
    try {
        await mongoose.connect(MONGO_URI);
        console.log("MongoDB connected");

        await findByCity();
    } catch (error) {
        console.log(error);
    } finally {
        await mongoose.disconnect();
    }
}

main();     