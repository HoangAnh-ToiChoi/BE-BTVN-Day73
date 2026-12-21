import Link from "next/link";

export default function Navbar() {
    return (
        <nav className="p-3  ">
            <ul className="flex gap-4">
                <li>
                    <Link href="/">home</Link>
                </li>
                <li>
                    <Link href="/about">about</Link>
                </li>
                <li>
                    <Link href="/contact">contact</Link>
                </li>
                <li>
                    <Link href="/products">products</Link>
                </li>
            </ul>
        </nav>
    );
}
