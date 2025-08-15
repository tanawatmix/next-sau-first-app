import Link from "next/link";
export default function NavBarMain() {
  return (
    <nav>
      <div className="flex justify-center gap-6 bg-amber-400 py-5">
        <Link className="hover:font-bold hover:scale-150 transition duration-150" href="/">หน้าหลัก</Link>
        <Link className="hover:font-bold hover:scale-150 transition duration-150" href="/about">เกี่ยวกับ</Link>
        <Link className="hover:font-bold hover:scale-150 transition duration-150" href="/contact">ติดต่อ</Link>
        <Link className="hover:font-bold hover:scale-150 transition duration-150" href="/faculty">คณะ</Link>
      </div>
    </nav>
  );
}
