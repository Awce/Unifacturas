import Navigation from "../ui/landing/navigationbar";

export default function Page() {
  return (
    <>
      <div className="items-center justify-items-center min-h-screen p-4 pb-20 gap-16 sm:p-20 font-[family-name:var(--font-geist-sans)]">
        <main className="flex flex-col gap-8 row-start-2 items-center sm:items-start">
          <Navigation />
        </main>
      </div>
    </>
  );
}
