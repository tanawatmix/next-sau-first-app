import NavBarFac from "./NavBarFac";

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div>
      <NavBarFac />
      <h1 className="text-center text-4xl my-2 text-pink-600">WOW WOW WOW</h1>
      {children}
    </div>
  );
}
