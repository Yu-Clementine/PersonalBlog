import { useEffect } from "react";
import { useNavigate, useLocation } from "react-router";
import { useHandleSignInCallback } from "@logto/react";
import { useI18n } from "./I18nProvider";

function getFromParam(search: string): string | null {
  const params = new URLSearchParams(search);
  return params.get("from");
}

export default function LogtoCallbackPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const from = getFromParam(location.search) || "/";

  const { isLoading, error } = useHandleSignInCallback(() => {
    navigate(from, { replace: true });
  });

  useEffect(() => {
    if (!isLoading && error) {
      console.error("Logto 回调处理失败", error);
      navigate("/", { replace: true });
    }
  }, [error, isLoading, navigate]);

  const { t } = useI18n();
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-24 text-center">
      <h2 className="text-2xl font-semibold mb-2">{t("logto.processingTitle")}</h2>
      <p className="text-muted-foreground">
        {isLoading ? t("logto.processing") : error ? t("logto.error") : t("logto.working")}
      </p>
    </div>
  );
}
