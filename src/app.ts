import {searchBooks} from "./catalog.js";
import {describeSearch} from "./presenter.js";
import type {SearchRequest} from "./contacts.js";
import {bookList} from "./catalog.js";

let counter = 0

// test part 4
const reqListV1: InputReq[] = [
    {
        sect: {
            query: "  ",
            category: "all",
            onlyAvailable: false,
            limit: 2
        }
    },
    {
        sect: {
            query: "CSS",
            category: "web",
            onlyAvailable: false,
            limit: 3
        }
    }
    ,
    {
        sect: {
            query: "CSS",
            category: "web",
            onlyAvailable: true,
            limit: 3
        }
    }
    ,
    {
        sect: {
            query: "guide",
            category: "design",
            onlyAvailable: true,
            limit: 1
        }
    }
    ,
    {
        sect: {
            query: "Empty",
            category: "all",
            onlyAvailable: false,
            limit: 0
        },
        serviceAvailable: false
    }
    ,
    {
        sect: {
            query: "Empty",
            category: "all",
            onlyAvailable: false,
            limit: 2
        },
        serviceAvailable: false
    }
]

for (const test of reqListV1) {
    counter++
    console.log(`${counter}. ` + describeSearch(await searchBooks(test.sect, test.serviceAvailable)))
}


const reqListV2: SearchRequest[] = [
    {query: "HTML", category: "design", onlyAvailable: false, limit: 3},
    {query: "HTML", category: "web", onlyAvailable: false, limit: 1.5},
    {query: "HTML", category: "web", onlyAvailable: false, limit: NaN},
    {query: "HTML", category: "web", onlyAvailable: false, limit: Infinity},
    {query: "", category: "all", onlyAvailable: true, limit: 1},
    {query: "", category: "all", onlyAvailable: false, limit: 1},
    {query: "HTML", category: "web", onlyAvailable: false, limit: 3}
]

counter = 0
for (const test of reqListV2) {

    const output = await searchBooks(test)
    counter++

    if (counter <= 4) {
        console.log(`5-${counter}- ` + describeSearch(output))
    } else if (counter === 6) {
        console.log(`5-${counter}- list: ${JSON.stringify(bookList)}`)
    } else {
        let total;
        if (output.ok) {
            total = output.data.total
        }
        console.log(`5-${counter}- total = ${total}`)
    }
}



