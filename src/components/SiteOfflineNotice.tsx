export function SiteOfflineNotice() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F3F5F8] px-6 py-16 text-[#141923]">
      <div className="max-w-md rounded-2xl border border-[#7E8CA5]/25 bg-white p-8 text-center shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5A589C]">
          Private Development
        </p>
        <h1 className="mt-3 text-xl font-semibold text-[#141923]">
          Site Currently Offline
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#4B5565]">
          This preview environment is currently offline and not accepting inquiries or payments.
        </p>
        <p className="mt-2 text-xs leading-relaxed text-[#6B7280]" lang="zh-HK">
          此預覽網站目前暫停開放，現不接受任何查詢、登記或付款。
        </p>
      </div>
    </main>
  );
}
