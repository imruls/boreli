import type { MetadataRoute } from "next";

// Boreli es una app privada: solo se indexan las pantallas de entrada
// (login/signup) para que se pueda encontrar por buscadores; el resto
// (biblioteca, perfil, /api, /auth) queda fuera. El proxy excluye
// /robots.txt de su matcher para que no lo redirija a /login sin sesión.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: ["/login", "/signup"],
      disallow: "/",
    },
  };
}
