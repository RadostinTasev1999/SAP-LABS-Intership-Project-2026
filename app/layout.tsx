import "./app.css";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html className="scroll-smooth" lang="en">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
