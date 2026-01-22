const mongoose = require("mongoose");

const initData = require("./data.js");

const Listing = require("../models/listing.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

main().then(() => {
    console.log("Connected To Database");
}).catch((err) => {
    console.log(err)
});


async function main () {
    await mongoose.connect(MONGO_URL);
};

const initDB = async () => {
    await Listing.deleteMany({});
    initData.data = initData.data.map((obj) => ({...obj, owner: "695eba35aa7d9f1629a9b644"}));
    await Listing.insertMany(initData.data);
    console.log("Data Was Initialized");
}

initDB();