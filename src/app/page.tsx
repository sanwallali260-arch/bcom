// app/page.tsx

export default function Home() {
  return (
    <main
      className="flex min-h-screen items-center justify-center bg-cover bg-center text-white"
      style={{ backgroundImage: "url('/bg-pic.jpg')" }}
    >
      <div className="bg-black/50 p-8 rounded-2xl text-center">
        <h1 className="text-5xl font-extrabold mb-4">Welcome</h1>
        <p className="text-lg mb-6">
          A simple homepage with a full background image and overlay text.
        </p>
        <button className="px-6 py-3 rounded-lg bg-white text-black font-semibold hover:bg-gray-200 transition">
          Explore
        </button>
      </div>
    </main>
  );
}
