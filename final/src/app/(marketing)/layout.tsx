import { Navbar } from "@/components/layout/navbar/navbar";
import { Footer } from "@/components/layout/footer/footer";

/**
 * Shell for every public marketing page (home, about, services, work,
 * blog, contact, and everything added later). Route groups — the
 * parentheses in the folder name — don't affect the URL, so
 * app/(marketing)/about/page.tsx still resolves to /about; the group
 * exists purely to attach this Navbar+Footer shell to a whole family of
 * pages in one place.
 *
 * This is the pattern that lets the site scale past 100 pages cleanly:
 * new pages are added as new folders under (marketing)/, each getting
 * this shell for free, with zero repeated boilerplate.
 */
export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  );
}
