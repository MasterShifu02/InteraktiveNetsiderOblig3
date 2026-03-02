export default function SearchHistory({ history }: { history: string[] }) {
    return (
        <select>
            {history?.map((item, i) => (
                <option key={i} value={item}>{item}</option>
            ))}
        </select>
    );
}
