import { getGameById } from "../../../lib/api";

export default async function GamePage({ params }: { params: Promise<{ id: string }> }) {
	const { id } = await params; // 👈 aquí se resuelve el Promise

	const game = await getGameById(id);

	if (!game) {
		return <div className="flex justify-center items-center p-8 text-red-500">Juego no encontrado</div>;
	}

	return (
		<div className="min-h-screen bg-linear-to-b from-gray-700 to-gray-900 p-8 flex items-center justify-center">
			<div className="max-w-xl mx-auto bg-gray-800 rounded-2xl shadow-2xl overflow-hidden border border-gray-700">
				{/* Imagen */}
				<div className="bg-gray-800 p-6 flex justify-center">
					<img
						src={`http://localhost:4000/${game.images[0].url}`}
						alt={game.name}
						className="w-94 h-94 object-contain rounded-lg "
					/>
				</div>

				{/* Contenido */}
				<div className="px-6 pb-6 text-center">
					<h1 className="text-4xl font-extrabold text-white mb-2 tracking-wide">{game.name}</h1>
					<p className="text-gray-300 mb-4 italic">{game.description}</p>

					{/* Categorías y Plataforma */}
					<div className="flex justify-center items-center gap-4 mb-6 flex-wrap">
						{game.categories.map((c: any) => (
							<span
								key={c.category.id}
								className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm shadow-sm"
							>
								{c.category.name}
							</span>
						))}
						<span className="bg-green-600 text-white px-3 py-1 rounded-full text-sm shadow-sm">
							{game.platform?.name ?? "Sin plataforma"}
						</span>
					</div>

					{/* Botón volver */}
					<a
						href="/"
						className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-full transition duration-200"
					>
						← Volver al catálogo
					</a>
				</div>
			</div>
		</div>

	);
}
