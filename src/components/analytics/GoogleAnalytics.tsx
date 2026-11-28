import { getGaMeasurementId } from "@/lib/analytics/config";

export function GoogleAnalytics() {
  const gaId = getGaMeasurementId();
  if (!gaId) return null;

  // Emit the standard snippet in the initial HTML so verification and the
  // client-side page tracker both see the same, already-initialized queue.
  const measurementId = JSON.stringify(gaId).replace(/</g, "\\u003c");
  return (
    <>
      <script async src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`} />
      <script
        id="google-analytics"
        dangerouslySetInnerHTML={{
          __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', ${measurementId}, {send_page_view: false});`,
        }}
      />
    </>
  );
}
