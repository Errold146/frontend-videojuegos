
const API_URL = process.env.NEXT_PUBLIC_API_URL!;

export async function getGames() {
    const res = await fetch(`${API_URL}/api/games`, {
        headers: { 
            "Content-Type": "application/json",
        },
        cache: "no-store", // evita cache en desarrollo
    });
    if (!res.ok) throw new Error("Error fetching games");
    return res.json();
}

export async function getGameById(id: string) {
    const res = await fetch(`${API_URL}/api/games/${id}`, {
        headers: { "Content-Type": "application/json" },
        cache: "no-store",
    });
    if (!res.ok) throw new Error(`Error fetching game ${id}`);
    const json = await res.json();
    return json.data ?? json;
}