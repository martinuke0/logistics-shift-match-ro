export const metadata = {
  title: 'Logistics Shift Match Romania',
  description: 'Match temporary workers with logistics and warehouse needs',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
