export const metadata = {
  title: 'Next.js Error Demo',
  description: 'Demonstrating unhandled errors that cause process crashes',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
