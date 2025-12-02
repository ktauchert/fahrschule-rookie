"use client";

interface AnmeldeButtonProps {
  className?: string;
  variant?: "primary" | "secondary" | "header" | "custom";
  children?: React.ReactNode;
}

/**
 * Anmelde-Button Component
 *
 * Warum POST-Form statt direkter Link?
 * - Der Fahrschulmanager-API Endpoint erfordert ein POST-Request mit einem
 *   verschlüsselten Token (t-Parameter)
 * - Bei direktem GET-Request (normaler Link) wird das Token nicht akzeptiert
 * - Die API authentifiziert über POST und leitet dann zur Anmeldeseite weiter
 * - target="_parent" stellt sicher, dass die Seite im gleichen Tab öffnet
 */
export function AnmeldeButton({
  className = "",
  variant = "primary",
  children = "Jetzt anmelden",
}: AnmeldeButtonProps) {
  const baseStyles =
    "inline-block font-semibold transition-all duration-200 rounded-lg cursor-pointer";

  const variantStyles: Record<
    "primary" | "secondary" | "header" | "custom",
    string
  > = {
    primary:
      "bg-orange-500 text-white px-8 py-3 hover:bg-orange-600 hover:scale-105 shadow-lg hover:shadow-xl",
    secondary:
      "bg-white text-orange-500 border-2 border-orange-500 px-8 py-3 hover:bg-orange-50 hover:border-orange-600",
    header: "bg-orange-500 text-white px-6 py-2.5 text-sm hover:bg-orange-600",
    custom: "", // No default styles, use className prop
  };

  return (
    <form
      method="POST"
      target="_parent"
      action="https://api.fahrschulmanager.de/onlineanmeldung/authenticate?t=oH%2BenRuJEfdHHfsX0l0oIfaW4eovJ%2BrPbXl9pNiXC942cVShUz7khzZbs%2FXOVwUDq5%2F6HLcIrmfroJtKh3r7PQ%3D%3D"
      className="inline-block"
    >
      <button
        type="submit"
        className={`${baseStyles} ${variantStyles[variant]} ${className}`}
      >
        {children}
      </button>
    </form>
  );
}
