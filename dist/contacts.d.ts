export type Category = "web" | "design";
export interface Book {
    id: string;
    title: string;
    category: Category;
    available: boolean;
}
export interface SearchRequest {
    query: string;
    category: "all" | Category;
    onlyAvailable: boolean;
    limit: number;
}
export type Result<T> = {
    ok: true;
    data: T;
} | {
    ok: false;
    code: "INVALID_LIMIT" | "UNAVAILABLE";
    message: string;
};
export interface Page<T> {
    items: T[];
    total: number;
}
//# sourceMappingURL=contacts.d.ts.map