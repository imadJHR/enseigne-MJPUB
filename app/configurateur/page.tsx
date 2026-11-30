import { pageMetadata } from "@/lib/site";
import { Breadcrumbs, PageIntro, FAQ } from "@/app/components/SiteUI";
import Configurator from "./Configurator";
import { configurationFontVariables } from "./fonts";
import { redirect } from "next/navigation";
export const metadata = pageMetadata(
  "Configurateur de lettres découpées sur mesure",
  "Personnalisez vos lettres découpées : texte, typographie, matériau et dimensions. Visualisez votre idée et préparez votre devis avec MJ PUB.",
  "/configurateur",
);
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ style?: string | string[] }>;
}) {
  const params = await searchParams;
  if (params.style === "lighted" || params.style === "lighted-box") {
    redirect("/demande-devis");
  }
  return (
    <div className={`container page-content ${configurationFontVariables}`}>
      <Breadcrumbs items={[{ name: "Configurateur" }]} />
      <PageIntro
        eyebrow="Lettres découpées sur mesure"
        title="Créez vos lettres découpées"
        description="Choisissez votre texte, le matériau et les dimensions. Cet aperçu vous aide à préparer le projet ; notre équipe confirmera les détails techniques et le prix sur devis."
      />
      <Configurator initialStyle="cut-out" />
      <section className="section faq-section">
        <div>
          <span className="section-index">Avant de vous lancer</span>
          <h2>Un aperçu, puis un projet précis.</h2>
        </div>
        <FAQ
          items={[
            {
              question: "Comment le prix est-il estimé ?",
              answer:
                "La largeur est estimée à partir du texte et de la hauteur. Le prix des lettres découpées est calculé à la surface selon le matériau choisi. Les options s’ajoutent à cette base. Le tracé réel, la pose et la livraison sont à confirmer sur devis.",
            },
            {
              question: "Puis-je utiliser mon logo ?",
              answer:
                "Oui. Envoyez votre fichier dans le formulaire de devis. Nous vérifierons sa faisabilité, les détails des lettres et la fixation adaptée au support.",
            },
          ]}
        />
      </section>
    </div>
  );
}
