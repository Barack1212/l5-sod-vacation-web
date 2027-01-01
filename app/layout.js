import "./globals.css";
import Navbar from "../components/Navbar";

export const metadata = {
  title: "L5 SOD Learning Platform",
  description: "A simple learning platform for students.",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
