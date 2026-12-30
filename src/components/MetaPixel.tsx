import { useEffect, useRef } from "react";
import {
  initMetaPixel,
  installWhatsAppClickTracking,
  isMetaPixelEnabled,
  trackMetaEvent,
} from "@/lib/meta-pixel";

/**
 * Liga o Meta Pixel nas páginas públicas (nunca no /admin — o componente
 * nem é renderizado lá). Sem ID configurado em src/lib/meta-pixel.ts,
 * este componente não carrega script nenhum e não envia dado algum.
 */
export function MetaPixel({ pathname }: { pathname: string }) {
  const firstPage = useRef(true);

  useEffect(() => {
    if (!isMetaPixelEnabled()) return;
    // initMetaPixel já dispara o PageView da primeira página;
    // nas navegações seguintes (SPA), cada troca de rota é um PageView.
    const active = initMetaPixel();
    if (active && !firstPage.current) {
      trackMetaEvent("PageView");
    }
    firstPage.current = false;
  }, [pathname]);

  useEffect(() => installWhatsAppClickTracking(), []);

  return null;
}
