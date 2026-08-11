import html2canvas from "html2canvas";
import { jsPDF } from "jspdf";
import confetti from "canvas-confetti";

export async function exportToPdf(
  elementId: string,
  fileName: string = "Cizgili_Not_Defteri"
): Promise<boolean> {
  try {
    const targetElement = document.getElementById(elementId);
    if (!targetElement) {
      console.error(`Element with id '${elementId}' not found.`);
      return false;
    }

    // Capture DOM canvas with comprehensive oklch CSS variable stripper in onclone
    const canvas = await html2canvas(targetElement, {
      scale: 2,
      useCORS: true,
      logging: false,
      backgroundColor: "#fdfbf7",
      windowWidth: targetElement.scrollWidth,
      windowHeight: targetElement.scrollHeight,
      onclone: (clonedDoc) => {
        // 1. Remove all stylesheet and style tags from cloned document head
        const allStyles = clonedDoc.querySelectorAll("style, link[rel='stylesheet']");
        allStyles.forEach((s) => s.remove());

        // 2. Remove inline CSS variables from html and body elements
        clonedDoc.documentElement.removeAttribute("style");
        clonedDoc.documentElement.className = "";
        if (clonedDoc.body) {
          clonedDoc.body.removeAttribute("style");
          clonedDoc.body.className = "";
        }

        // 3. Remove inline oklch custom variables from all cloned elements
        const allEls = clonedDoc.querySelectorAll("*");
        allEls.forEach((el) => {
          const htmlEl = el as HTMLElement;
          if (htmlEl.style) {
            for (let i = htmlEl.style.length - 1; i >= 0; i--) {
              const prop = htmlEl.style[i];
              if (prop && prop.startsWith("--")) {
                htmlEl.style.removeProperty(prop);
              }
            }
          }
        });

        // 4. Inject clean standard CSS with zero oklch declarations
        const cleanStyle = clonedDoc.createElement("style");
        cleanStyle.innerHTML = `
          @import url('https://fonts.googleapis.com/css2?family=Caveat:wght@400..700&family=Dancing+Script:wght@400..700&family=Indie+Flower&family=Inter:wght@400;700&display=swap');

          *, *::before, *::after {
            box-sizing: border-box !important;
            margin: 0;
            padding: 0;
          }

          .notepad-paper {
            background-color: #fdfbf7 !important;
            box-shadow: none !important;
            position: relative !important;
            width: 850px !important;
            min-height: 1050px !important;
            padding: 40px !important;
          }

          .ruled-lines-small {
            background-image: linear-gradient(to bottom, transparent 31px, rgba(59, 130, 246, 0.25) 32px) !important;
            background-size: 100% 32px !important;
          }

          .ruled-lines-medium {
            background-image: linear-gradient(to bottom, transparent 35px, rgba(59, 130, 246, 0.25) 36px) !important;
            background-size: 100% 36px !important;
          }

          .ruled-lines-large {
            background-image: linear-gradient(to bottom, transparent 43px, rgba(59, 130, 246, 0.25) 44px) !important;
            background-size: 100% 44px !important;
          }

          .ruled-lines-xlarge {
            background-image: linear-gradient(to bottom, transparent 51px, rgba(59, 130, 246, 0.25) 52px) !important;
            background-size: 100% 52px !important;
          }

          .margin-line-left {
            position: absolute !important;
            top: 0 !important;
            bottom: 0 !important;
            left: 72px !important;
            width: 2px !important;
            background-color: #ec4899 !important;
            z-index: 10 !important;
          }

          .font-arial { font-family: Arial, Helvetica, sans-serif !important; }
          .font-georgia { font-family: Georgia, serif !important; }
          .font-courier { font-family: 'Courier New', Courier, monospace !important; }
          .font-times { font-family: 'Times New Roman', Times, serif !important; }
          .font-caveat { font-family: 'Caveat', cursive !important; }
          .font-indie { font-family: 'Indie Flower', cursive !important; }
          .font-dancing { font-family: 'Dancing Script', cursive !important; }

          textarea {
            width: 100% !important;
            background: transparent !important;
            border: none !important;
            outline: none !important;
            resize: none !important;
            padding-left: 88px !important;
            padding-right: 24px !important;
            padding-top: 0 !important;
          }

          input {
            background: transparent !important;
            border: none !important;
            outline: none !important;
          }
        `;
        clonedDoc.head.appendChild(cleanStyle);

        // 5. Ensure textarea value is copied properly into cloned textarea
        const origTextarea = targetElement.querySelector("textarea");
        const clonedTextarea = clonedDoc.querySelector("textarea");
        if (origTextarea && clonedTextarea) {
          clonedTextarea.value = origTextarea.value;
          clonedTextarea.style.color = origTextarea.style.color || "#1e293b";
        }
      },
    });

    const imgData = canvas.toDataURL("image/png");

    // Generate A4 document
    const pdf = new jsPDF({
      orientation: "portrait",
      unit: "mm",
      format: "a4",
    });

    const imgProps = pdf.getImageProperties(imgData);
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

    const pageHeight = pdf.internal.pageSize.getHeight();
    let heightLeft = pdfHeight;
    let position = 0;

    pdf.addImage(imgData, "PNG", 0, position, pdfWidth, pdfHeight);
    heightLeft -= pageHeight;

    while (heightLeft > 0) {
      position = heightLeft - pdfHeight;
      pdf.addPage();
      pdf.addImage(imgData, "PNG", 0, position, pdfWidth, pdfHeight);
      heightLeft -= pageHeight;
    }

    const sanitizedFileName =
      fileName.trim().replace(/[^a-zA-Z0-9_-]/g, "_") || "Cizgili_Not_Defteri";

    pdf.save(`${sanitizedFileName}.pdf`);

    // Confetti animation
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.7 },
      colors: ["#10b981", "#3b82f6", "#ec4899", "#f59e0b"],
    });

    return true;
  } catch (error) {
    console.error("html2canvas PDF export error:", error);
    // Fallback: trigger browser print dialog if html2canvas fails
    window.print();
    return false;
  }
}
