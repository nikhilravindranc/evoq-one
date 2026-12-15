import { ConfigxPage } from "@/components/configx/ConfigxPage";
import { pageMeta, PageJsonLd } from "@/lib/seo";

export const metadata = pageMeta("/products/configx");

export default function Page() {
  return (
    <>
      <PageJsonLd path="/products/configx" />
      <ConfigxPage />
    </>
  );
}
