import { Link } from "react-router";
import { useI18n } from "./I18nProvider";

export default function NotFoundPage() {

  const { t } = useI18n();
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-24 text-center">
      <h1 className="text-4xl font-bold mb-4">{t("notFound.title")}</h1>
      <p className="text-muted-foreground mb-8">{t("notFound.description")}</p>
      <Link className="inline-block px-5 py-2 rounded-lg bg-rococo-pink text-white" to="/">
        {t("notFound.backToHome")}
      </Link>
    </div>
  );
}
