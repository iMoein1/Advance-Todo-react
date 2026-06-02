export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased selection:bg-blue-200 selection:text-blue-900">
      <div className="max-w-3xl mx-auto px-4 py-8 md:py-12">

        <main className="w-full">
          {children}
        </main>
      </div>
    </div>
  );
}