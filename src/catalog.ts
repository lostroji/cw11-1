import type {Book, Page, Result} from "./contacts.ts"

const bookList: Book[] = [
    {
        id: "b1",
        title: "HTML Basics Web",
        category: "web",
        available: true
    },
    {
        id: "b2",
        title: "CSS Layout",
        category: "web",
        available: false
    },
    {
        id: "b3",
        title: "Color guide",
        category: "design",
        available: true
    }
]

function searchBooks(request, serviceAvailable = true): Promise<Result<Page<Book>>> {

}