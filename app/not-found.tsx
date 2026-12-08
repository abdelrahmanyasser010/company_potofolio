import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-codely grid min-h-[65vh] place-items-center py-20 text-center">
      <div>
        <div className="text-xs font-bold tracking-[0.2em] text-[#4E5D78]">404 / CODELY</div>
        <h1 className="mt-4 text-4xl font-bold text-[#0D2743] sm:text-5xl">
          This route is not part of the build.
        </h1>
        <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-[#4E5D78]">
          The page may have moved while the portfolio was being updated.
        </p>
        <Link href="/" className="button-primary mt-8">
          Back home
        </Link>
      </div>
    </section>
  );
}
