import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import Navbar from "@/app/_components/Navbar";
import Counter from "./_components/counter";

export default function RootLayout({ children }) {
    return (
        <html
            lang="vi"
            // className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
        >
            <body className="min-h-full flex flex-col">
                <div className="flex justify-between items-center border-b border-gray-300">
                    <Counter />
                    <Navbar />
                </div>

                <main>{children}</main>
            </body>
        </html>
    );
}
