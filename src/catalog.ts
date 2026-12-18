import type {Book, Page, Result, SearchRequest, Category} from "./contacts.ts"

export const bookList: Book[] = [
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

export async function searchBooks(request: SearchRequest, serviceAvailable = true): Promise<Result<Page<Book>>> {
    if (request.limit < 1 || request.limit > 3 || !Number.isInteger(request.limit)) {
        return {
            ok: false, code: "INVALID_LIMIT",
            message: "Limit must be an integer from 1 to 3"
        }
    }
    if (!serviceAvailable) {
        return {
            ok: false,
            code: "UNAVAILABLE",
            message: "Catalog is unavailable"
        }
    }

    let foundBooks
    if (request.category === "all") {
        foundBooks = bookList.filter(item => item.title.trim().toLowerCase().includes(request.query.trim().toLocaleLowerCase()))
    } else {
        foundBooks = bookList.filter(item => item.title.trim().toLowerCase().includes(request.query.trim().toLocaleLowerCase()) && item.category === request.category)
    }


    return {
        ok: true,
        data: {
            total: request.onlyAvailable ? foundBooks.filter(item => item.available).length : foundBooks.length,
            items: foundBooks.length === 0 ? [] : foundBooks.slice(0, request.limit)
        }
    }
}

