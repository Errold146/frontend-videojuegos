import Logo from "@/components/Logo";
import { getGames } from "../lib/api";

export default async function HomePage() {
    const { data } = await getGames();

    return (
		<main className="p-8 bg-gray-600">
			<h1 className="text-4xl text-gray-900 font-black mb-6 flex gap-3 justify-center items-center">
				<span><Logo /></span>
				Bk Video Juegos
			</h1>
			<div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
				{data.map((game: any, index: number) => (
					<div
						key={game.id}
						className="bg-gray-800 shadow-xl text-white rounded-lg overflow-hidden flex flex-col"
					>
						{/* Imagen */}
						{game.images?.[0] && (
							<img
								src={`http://localhost:4000/${game.images[0].url}`}
								alt={game.name}
								className="w-full aspect-square object-contain bg-gray-800"
							/>
						)}

						{/* Contenido */}
						<div className="p-4 flex flex-col grow">
							<h2 className="text-2xl font-semibold mb-2 text-center">{game.name}</h2>
							<p className="text-gray-300 mb-4">{game.description}</p>

							{/* Categorías y Plataforma */}
							<div
								className={`flex justify-between mb-2 ${
									index % 2 === 0 ? "flex-row" : "flex-row-reverse"
								}`}
							>
								<div>
									<span className="font-bold">Categorías:</span>{" "}
									{game.categories.map((c: any) => c.category.name).join(", ")}
								</div>
								<div>
									<span className="font-bold">Plataforma:</span>{" "}
									{game.platform?.name ?? "Sin plataforma"}
								</div>
							</div>

							{/* Botón */}
							<div className="mt-auto">
								<a
									href={`/games/${game.id}`}
									className="block bg-blue-600 hover:bg-blue-700 text-center py-2 rounded-md"
								>
									Ver detalles
								</a>
							</div>
						</div>
					</div>
				))}
			</div>
		</main>
    );
}
