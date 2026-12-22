export default function ListaReservas({ reservas, onEliminar }) {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-md">
      <h2 className="mb-4 text-xl font-bold text-slate-800">
        Lista de reservas
      </h2>

      {reservas.length === 0 ? (
        <p className="text-gray-500">No hay reservas registradas.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-blue-100">
              <tr>
                <th className="p-3">Cliente</th>
                <th className="p-3">Tour</th>
                <th className="p-3">Personas</th>
                <th className="p-3">Total</th>
                <th className="p-3">Acción</th>
              </tr>
            </thead>

            <tbody>
              {reservas.map((r) => (
                <tr key={r.id} className="border-b">
                  <td className="p-3">{r.cliente}</td>
                  <td className="p-3">
                    {r.tour_nombre ?? r.nombre_tour}
                  </td>
                  <td className="p-3">{r.personas}</td>
                  <td className="p-3">
                    S/ {Number(r.total).toFixed(2)}
                  </td>
                  <td className="p-3">
                    <button
                      onClick={() => onEliminar(r.id)}
                      className="rounded-lg bg-red-600 px-3 py-2 text-white hover:bg-red-700"
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}