import Link from "next/link";

export function Navbar() {
  return (
    <>
      <nav>
        <h1>또바헤어에용</h1>
      </nav>
      <div>
        <Link href="/">Home</Link>
      </div>
      <div>
        <Link href="/about">About</Link>
      </div>
      <div>
        <Link href="/board">Board</Link>
      </div>
    </>
  );
}
