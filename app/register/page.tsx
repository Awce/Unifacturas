import Register from "../ui/dashboard/register/register";

export default function Page() {
  return (
    <>
      <div className="items-center justify-items-center min-h-screen  gap-16 sm:p-20 font-[family-name:var(--font-geist-sans)]">
        <main className="flex flex-col gap-8 row-start-2 items-center sm:items-start">
         <Register />
        </main>
      </div>
    </>
  );
}
