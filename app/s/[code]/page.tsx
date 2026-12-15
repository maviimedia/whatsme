import { fetchQuery } from "convex/nextjs";
import { api } from "@/convex/_generated/api";
import Link from "next/link";

export const instant = false;

export const metadata = {
  title: "Shared Files — WhatsMe",
  robots: { index: false, follow: false },
};

function fmtSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default async function SharedFilesPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;
  const data = await fetchQuery(api.templates.getSharedTemplate, { code });

  return (
    <main className="min-h-[100dvh] bg-wabg text-waink font-manrope flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-[440px] bg-white border border-waline rounded-[8px] p-5">
        <div className="flex items-center gap-2.5">
          <img src="/assets/logo.svg" alt="WhatsMe" className="h-9 w-9 object-contain" />
          <p className="text-[16px] font-medium">WhatsMe</p>
        </div>

        {data === null ? (
          <div className="text-center py-8">
            <span className="w-14 h-14 rounded-full bg-wapanel flex items-center justify-center mx-auto">
              <i className="ri-link-unlink-line text-[24px] text-wasub"></i>
            </span>
            <h1 className="text-[18px] font-medium mt-4">This link is not available</h1>
            <p className="text-[14px] text-wasub leading-[1.55] mt-1.5">
              The files may have been removed, or the link is incorrect.
            </p>
            <Link
              href="/"
              className="inline-flex items-center h-10 px-4 rounded-[6px] bg-brand text-waink text-[14px] font-medium hover:bg-brandhover transition-colors mt-5"
            >
              Go to WhatsMe
            </Link>
          </div>
        ) : (
          <>
            <h1 className="text-[18px] font-medium mt-4">{data.name}</h1>
            <p className="text-[14px] text-wasub leading-[1.55] mt-1">
              {data.files.length}{" "}
              {data.files.length === 1 ? "file" : "files"} shared with you. Tap
              Download to save {data.files.length === 1 ? "it" : "them"}.
            </p>
            <div className="flex flex-col gap-2 mt-4">
              {data.files.map((f) =>
                f.url ? (
                  <a
                    key={f.name + f.size}
                    href={f.url}
                    download={f.name}
                    className="flex items-center gap-2.5 border border-waline rounded-[6px] px-3 py-2.5 hover:bg-[#F0F2F5] transition-colors"
                  >
                    <i className="ri-file-line text-[18px] text-wasub shrink-0"></i>
                    <span className="flex-1 min-w-0">
                      <span className="block truncate text-[14px] font-medium">{f.name}</span>
                      <span className="block text-[12px] text-wasub">{fmtSize(f.size)}</span>
                    </span>
                    <span className="flex items-center gap-1 text-[13px] font-medium text-branddark shrink-0">
                      <i className="ri-download-line text-[16px]"></i>Download
                    </span>
                  </a>
                ) : null
              )}
            </div>
            <p className="text-[12px] text-wasub mt-4 text-center">
              Shared via WhatsMe
            </p>
          </>
        )}
      </div>
    </main>
  );
}
