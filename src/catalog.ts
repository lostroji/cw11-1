import type { Book, Page, Result, SearchRequest } from "./contacts.ts"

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

async function searchBooks(request: SearchRequest, serviceAvailable = true): Promise<Result<Page<Book>>> {
    if (request.limit < 1 || request.limit > 3 || typeof request.limit !== "number") {
        return {
            ok: false, code: "INVALID_LIMIT",
            message: "Invalid limit"
        }
    }
    if (!serviceAvailable) {
        return {
            ok: false,
            code: "UNAVAILABLE",
            message: "Unavailable Data"
        }
    }

    const foundBooks = bookList.filter(item => item.title.trim() === request.query.trim())

    // if ( typeof foundBooks === "undefined") {
    //     return []
    // }

    const items = foundBooks.length === 0? []: foundBooks.slice(0, request.limit)

    return {
        ok: true,
        data: {
            total: foundBooks.length,
            items: items
        }
    }


}

