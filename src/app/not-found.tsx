import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap py-24 text-center">
      <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#a5641a]">Error 404</p>
      <h1 className="mt-2 font-display text-4xl font-extrabold text-[#12151a]">
        Esta guía o página no existe
      </h1>
      <p className="mx-auto mt-3 max-w-md text-sm text-slate-600">
        Puede que el enlace haya cambiado. Usa la calculadora de pintura o explora nuestras categorías principales.
      </p>
      <div className="mt-6 flex justify-center gap-3">
        <Link
          href="/"
          className="rounded-xl bg-[#171a1e] px-5 py-3 font-display text-xs font-extrabold text-white"
        >
          Volver al inicio
        </Link>
        <Link
          href="/calculadora/"
          className="rounded-xl border border-slate-300 bg-white px-5 py-3 font-display text-xs font-extrabold text-[#12151a]"
        >
          Ir a la calculadora
        </Link>
      </div>
    </div>
  );
}
