export default function PageHero({ title }) {
  return (
    <section
      className="bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/images/bg6.jpg')" }}
    >
      <div className="bg-black/50">
        <div className="mx-auto max-w-6xl px-4 py-20">
          <h1 className="text-3xl font-semibold text-white">{title}</h1>
        </div>
      </div>
    </section>
  );
}
