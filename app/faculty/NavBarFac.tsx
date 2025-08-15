import Link from "next/link";
export default function NavBarFac() {
  return (
    <nav>
      <div className="flex justify-center gap-6 bg-blue-400 py-5 text-white">
        <Link
          className="hover:font-bold hover:scale-150 transition duration-150"
          href="/faculty/artsci"
        >
          com-sci
        </Link>
        <Link
          className="hover:font-bold hover:scale-150 transition duration-150"
          href="/faculty/business"
        >
          business
        </Link>
        <Link
          className="hover:font-bold hover:scale-150 transition duration-150"
          href="/faculty/engineer"
        >
          engineer  
        </Link>
        <Link
          className="hover:font-bold hover:scale-150 transition duration-150"
          href="/faculty/law"
        >
          law
        </Link>
      </div>
    </nav>
  );
}
