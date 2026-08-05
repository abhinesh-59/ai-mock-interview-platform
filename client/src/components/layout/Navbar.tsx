import Button from "../ui/Button";
import Logo from "../ui/Logo";
import ThemeToggle from "../ui/ThemeToggle";

function Navbar() {
  return (
    <nav className="flex items-center justify-between border-b border-gray-200 px-10 py-5">

      <Logo />

      <div className="flex items-center gap-8 font-medium">
        <a href="#">Home</a>
        <a href="#">Features</a>
        <a href="#">Pricing</a>
      </div>

      <div className="flex items-center gap-4">
        <ThemeToggle />

        <Button variant="outline">
          Login
        </Button>

        <Button>
          Get Started
        </Button>
      </div>

    </nav>
  );
}

export default Navbar;