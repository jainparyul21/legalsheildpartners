import { useEffect, useState } from "react";
import { DISCLAIMER } from "@/constants/testIds";

const DISCLAIMER_TEXT = `The Bar Council of India rules prohibit Advocates from advertising or soliciting work in any form or manner. By accessing the Legal Shield Partners website, you acknowledge and agree that:

• This website and its contents are for informational purposes only and are not in the nature of solicitation, advertisement, or inducement.
• Any information provided here does not constitute legal advice and should not be relied upon as such.
• Accessing this website does not create an attorney-client relationship between you and Legal Shield Partners.
• You confirm that you have voluntarily sought information about Legal Shield Partners for your own use and that there has been no solicitation, advertisement, or inducement from Legal Shield Partners, its partners, or its members.

If you do not agree, please do not proceed further.`;

export default function DisclaimerModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const agreed = sessionStorage.getItem("lsp_disclaimer_agreed");
    if (!agreed) setOpen(true);
  }, []);

  if (!open) return null;

  const agree = () => {
    sessionStorage.setItem("lsp_disclaimer_agreed", "1");
    setOpen(false);
  };

  const disagree = () => {
    window.location.href = "https://www.google.com";
  };

  return (
    <div
      data-testid={DISCLAIMER.modal}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#1A2547]/85 backdrop-blur-sm"
    >
      <div className="bg-[#F9F8F6] max-w-3xl w-full border border-[#D4AF37] shadow-2xl">
        <div className="p-8 md:p-12">
          <p className="eyebrow text-[#D4AF37]">Disclaimer</p>
          <h2 className="font-serif-lsp text-3xl md:text-4xl text-[#0A1128] mt-3 leading-tight">
            Legal Shield Partners
          </h2>
          <div className="h-px w-16 bg-[#D4AF37] my-6" />
          <div className="text-[15px] leading-relaxed text-[#475569] whitespace-pre-line max-h-[45vh] overflow-y-auto pr-2">
            {DISCLAIMER_TEXT}
          </div>
          <div className="mt-8 flex flex-col-reverse sm:flex-row justify-end gap-3">
            <button
              data-testid={DISCLAIMER.disagree}
              onClick={disagree}
              className="px-8 py-3 border border-[#1A2547]/30 text-[#1A2547] hover:bg-[#1A2547] hover:text-[#F9F8F6] transition-colors duration-300 text-sm font-medium tracking-wide"
            >
              I DISAGREE
            </button>
            <button
              data-testid={DISCLAIMER.agree}
              onClick={agree}
              className="px-8 py-3 bg-[#1A2547] text-[#F9F8F6] hover:bg-[#D4AF37] hover:text-[#1A2547] transition-colors duration-300 text-sm font-medium tracking-wide"
            >
              I AGREE
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
