import type { Metadata } from 'next';
import { Hind_Siliguri } from 'next/font/google';
import './globals.css';

const hindSiliguri = Hind_Siliguri({
  weight: ['300', '400', '500', '600', '700'],
  subsets: ['bengali', 'latin'],
  display: 'swap',
  variable: '--font-hind-siliguri',
});

export const metadata: Metadata = {
  title: 'Zynora - Online Shop | জাইনোরা অনলাইন শপ',
  description: 'Zynora Online Shop - প্রিমিয়াম অনলাইন শপ। কিডস অ্যান্ড বেবি ফ্যাশন, লেডিস ও ট্রেন্ডি কালেকশন। ১০০% কোয়ালিটি নিশ্চিত, ১-পৃষ্ঠার দ্রুততম ক্যাশ অন ডেলিভারি, বিকাশ ও নগদ পেমেন্ট।',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="bn" className={hindSiliguri.variable}>
      <body className="font-['Hind_Siliguri',sans-serif] bg-[#F8F9FA] text-[#1F2937] antialiased selection:bg-[#FF2D2C] selection:text-white" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
