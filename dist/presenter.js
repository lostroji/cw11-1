import { bookList } from "./catalog.js";
export function describeSearch(result) {
    if (!result.ok) {
        return `Error: ERROR ${result.code}: ${result.message}`;
    }
    if (result.data.items.length === 0) {
        return "Empty result: No books found";
    }
    return `Successful result: Showing ${result.data.items.length} of ${result.data.total}: ${result.data.items.map(item => item.title).join(" | ")}`;
}
//# sourceMappingURL=presenter.js.map