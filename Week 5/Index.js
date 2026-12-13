const mongoose = require("mongoose");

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

async function insertOne(name, age, gender, salary) {
    const doc = new Person({
        name,
        age,
        gender,
        salary
    });

    return await doc.save();
}

async function insertMany() {
    const records = [
        { name: "SimonNHQ", age: 42, gender: "Male", salary: 3456 },
        { name: "NeeshaNN", age: 53, gender: "Female", salary: 1000 },
        { name: "MaryNHQ", age: 27, gender: "Female", salary: 5402 },
        { name: "MikeNJQ", age: 40, gender: "Male", salary: 4519 }
    ];

    return await Person.insertMany(records);
}

async function findAll() {
    return await Person.find({});
}

async function findFemalesOver30() {
    return await Person.find({
        gender: "Female",
        age: { $gte: 30 }
    }).sort({ salary: 1 });
}

async function countDocuments() {
    return await Person.countDocuments();
}

async function deleteManyPersons() {
    return await Person.deleteMany({
        age: { $gte: 45 }
    });
}

async function updateManyPersons() {
    return await Person.updateMany(
        { gender: "Female" },
        { salary: 5555 }
    );
}

module.exports = {
    insertOne,
    insertMany,
    findAll,
    findFemalesOver30,
    countDocuments,
    deleteManyPersons,
    updateManyPersons
};
