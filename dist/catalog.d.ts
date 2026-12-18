import type { Book, Page, Result, SearchRequest } from "./contacts.ts";
export declare const bookList: Book[];
export declare function searchBooks(request: SearchRequest, serviceAvailable?: boolean): Promise<Result<Page<Book>>>;
//# sourceMappingURL=catalog.d.ts.map