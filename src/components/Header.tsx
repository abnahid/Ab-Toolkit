import Link from "next/link";
import { ChefHat, BookMarked, LayoutDashboard, Info, Phone } from "lucide-react";
import { Button } from "./ui/button";

export default function Header() {
  return (
    <header className="border-b bg-card/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto flex items-center justify-between p-4 flex-wrap">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold text-primary font-headline mb-2 md:mb-0">
          <ChefHat className="h-7 w-7" />
          <span>Fridge Feast</span>
        </Link>
        <nav className="flex items-center gap-2 flex-wrap">
            <Button asChild variant="ghost">
                <Link href="/">
                    Home
                </Link>
            </Button>
            <Button asChild variant="ghost">
                <Link href="/about">
                    <Info className="mr-2 h-4 w-4" />
                    About Us
                </Link>
            </Button>
            <Button asChild variant="ghost">
                <Link href="/contact">
                    <Phone className="mr-2 h-4 w-4" />
                    Contact Us
                </Link>
            </Button>
            <Button asChild variant="ghost">
                <Link href="/dashboard">
                    <LayoutDashboard className="mr-2 h-4 w-4" />
                    Dashboard
                </Link>
            </Button>
            <Button asChild variant="ghost">
                <Link href="/saved">
                    <BookMarked className="mr-2 h-4 w-4" />
                    Saved Recipes
                </Link>
            </Button>
        </nav>
      </div>
    </header>
  );
}
