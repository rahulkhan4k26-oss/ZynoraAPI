import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-gray-50 text-center font-['Hind_Siliguri',sans-serif]">
      <h2 className="text-3xl font-bold text-gray-900 mb-2">পৃষ্ঠাটি পাওয়া যায়নি (404)</h2>
      <p className="text-gray-600 mb-6">আপনি যে পৃষ্ঠাটি খুঁজছেন তা বিদ্যমান নেই বা স্থানান্তরিত হয়েছে।</p>
      <Link
        href="/"
        className="px-6 py-2.5 bg-[#FF2D2C] text-white font-bold rounded-xl shadow-md hover:bg-red-600 transition"
      >
        হোম পেজে ফিরে যান
      </Link>
    </div>
  );
}
