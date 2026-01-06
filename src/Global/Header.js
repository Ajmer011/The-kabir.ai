import Navigation from "./Navigation";

export default function Header() {
  return (
    <header className="bg-white shadow-md sticky top-0 z-[100] font-bold">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="h-[80px] flex items-center">
          <Navigation />
        </div>
      </div>
    </header>
  );
}
