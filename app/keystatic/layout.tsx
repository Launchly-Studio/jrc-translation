// The dashboard has its own page frame, separate from the site's [lang] layout.
import KeystaticApp from "./keystatic";

export const metadata = { title: "JRC website – dashboard", robots: { index: false, follow: false } };

export default function Layout() {
  return (
    <html lang="en">
      <body>
        {/* Each box and article paragraph follows its own text: Arabic is typed and shown right-to-left */}
        <style>{`input, textarea, [contenteditable="true"] > * { unicode-bidi: plaintext; text-align: start; }`}</style>
        <KeystaticApp />
      </body>
    </html>
  );
}
