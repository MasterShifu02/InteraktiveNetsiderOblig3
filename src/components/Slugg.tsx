export function UrlTitleSlugg(title: string) {
    return title
    //.replace(/%20/g, "_")
    .replace(/ /g, "_")

}

export function RealTitleSlugg(title: string) {
    return title
    .replace(/_/g, " ")
}
