export default function Resumen({ reservas }) {
  const ingresos = reservas.reduce(
    (suma, r) => suma + Number(r.total), 0
  );

  const personas = reservas.reduce(
    (suma, r) => suma + Number(r.personas), 0
  );

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <div className="rounded-xl bg-blue-700 p-5 text-white">
        <p>Total de reservas</p>
        <p className="text-3xl font-bold">{reservas.length}</p>
      </div>

      <div className="rounded-xl bg-teal-600 p-5 text-white">
        <p>Personas reservadas</p>
        <p className="text-3xl font-bold">{personas}</p>
      </div>

      <div className="rounded-xl bg-indigo-700 p-5 text-white">
        <p>Ingresos totales</p>
        <p className="text-3xl font-bold">
          S/ {ingresos.toFixed(2)}
        </p>
      </div>
    </div>
  );
}