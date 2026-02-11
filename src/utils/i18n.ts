export const languages = {
  en: 'English',
  es: 'Espanol',
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = 'en';

export const ui = {
  en: {
    'site.title': 'StackPicker - Find Your Perfect Project Management Tool',
    'site.description': 'Compare the best project management tools side by side. Pricing, features, pros & cons for Asana, Monday.com, ClickUp, Notion, Trello, and more.',
    'nav.home': 'Home',
    'nav.compare': 'Compare',
    'nav.alternatives': 'Alternatives',
    'nav.best': 'Best For',
    'nav.blog': 'Blog',
    'nav.newsletter': 'Newsletter',
    'hero.title': 'Find Your Perfect Project Management Tool',
    'hero.subtitle': 'Compare features, pricing, and reviews of the top PM tools side by side. Make the right choice for your team.',
    'hero.cta': 'Start Comparing',
    'hero.tools_compared': 'tools compared',
    'hero.features_tracked': 'features tracked',
    'hero.updated': 'Updated weekly',
    'comparison.features': 'Features',
    'comparison.pricing': 'Pricing',
    'comparison.pros': 'Pros',
    'comparison.cons': 'Cons',
    'comparison.bestFor': 'Best For',
    'comparison.rating': 'Rating',
    'comparison.verdict': 'Our Verdict',
    'comparison.tryCta': 'Try {tool} Free',
    'comparison.startingAt': 'Starting at',
    'comparison.perUser': '/user/month',
    'comparison.free': 'Free plan available',
    'comparison.noFree': 'No free plan',
    'comparison.yes': 'Yes',
    'comparison.no': 'No',
    'comparison.viewAll': 'View All Comparisons',
    'alternatives.title': 'Best {tool} Alternatives in 2026',
    'alternatives.subtitle': 'Looking for a {tool} replacement? Here are the best alternatives compared.',
    'best.title': 'Best Project Management Tools for {useCase}',
    'footer.about': 'About',
    'footer.contact': 'Contact',
    'footer.privacy': 'Privacy Policy',
    'footer.disclaimer': 'We may earn affiliate commissions from links on this site. This does not affect our editorial independence.',
    'newsletter.title': 'Stay Updated',
    'newsletter.subtitle': 'Get weekly PM tool updates, new comparisons, and exclusive deals.',
    'newsletter.cta': 'Subscribe Free',
    'newsletter.placeholder': 'Enter your email',
    'newsletter.consent': 'I agree to receive weekly emails. Unsubscribe anytime.',
    'newsletter.sending': 'Subscribing...',
    'newsletter.success': 'You\'re subscribed! Check your inbox to confirm.',
    'newsletter.error': 'Something went wrong. Please try again.',
    'newsletter.invalid': 'Please enter a valid email address.',
    'thanks.title': 'Thanks for Subscribing!',
    'thanks.subtitle': 'Check your inbox to confirm your subscription. We\'ll send you weekly PM tool updates.',
    'thanks.back': 'Back to Home',
    'thanks.explore': 'While you wait, explore our comparisons:',
  },
  es: {
    'site.title': 'StackPicker - Encuentra Tu Herramienta de Gestion de Proyectos Ideal',
    'site.description': 'Compara las mejores herramientas de gestion de proyectos lado a lado. Precios, caracteristicas, pros y contras de Asana, Monday.com, ClickUp, Notion, Trello y mas.',
    'nav.home': 'Inicio',
    'nav.compare': 'Comparar',
    'nav.alternatives': 'Alternativas',
    'nav.best': 'Mejor Para',
    'nav.blog': 'Blog',
    'nav.newsletter': 'Boletin',
    'hero.title': 'Encuentra Tu Herramienta de Gestion de Proyectos Ideal',
    'hero.subtitle': 'Compara caracteristicas, precios y resenas de las mejores herramientas de PM lado a lado. Toma la decision correcta para tu equipo.',
    'hero.cta': 'Empezar a Comparar',
    'hero.tools_compared': 'herramientas comparadas',
    'hero.features_tracked': 'caracteristicas rastreadas',
    'hero.updated': 'Actualizado semanalmente',
    'comparison.features': 'Caracteristicas',
    'comparison.pricing': 'Precios',
    'comparison.pros': 'Pros',
    'comparison.cons': 'Contras',
    'comparison.bestFor': 'Mejor Para',
    'comparison.rating': 'Calificacion',
    'comparison.verdict': 'Nuestro Veredicto',
    'comparison.tryCta': 'Prueba {tool} Gratis',
    'comparison.startingAt': 'Desde',
    'comparison.perUser': '/usuario/mes',
    'comparison.free': 'Plan gratuito disponible',
    'comparison.noFree': 'Sin plan gratuito',
    'comparison.yes': 'Si',
    'comparison.no': 'No',
    'comparison.viewAll': 'Ver Todas las Comparaciones',
    'alternatives.title': 'Mejores Alternativas a {tool} en 2026',
    'alternatives.subtitle': 'Buscando un reemplazo para {tool}? Aqui estan las mejores alternativas comparadas.',
    'best.title': 'Mejores Herramientas de Gestion de Proyectos para {useCase}',
    'footer.about': 'Acerca de',
    'footer.contact': 'Contacto',
    'footer.privacy': 'Politica de Privacidad',
    'footer.disclaimer': 'Podemos ganar comisiones de afiliados de los enlaces en este sitio. Esto no afecta nuestra independencia editorial.',
    'newsletter.title': 'Mantente Actualizado',
    'newsletter.subtitle': 'Recibe actualizaciones semanales de herramientas PM, nuevas comparaciones y ofertas exclusivas.',
    'newsletter.cta': 'Suscribete Gratis',
    'newsletter.placeholder': 'Ingresa tu email',
    'newsletter.consent': 'Acepto recibir correos semanales. Puedo cancelar en cualquier momento.',
    'newsletter.sending': 'Suscribiendo...',
    'newsletter.success': 'Te has suscrito! Revisa tu bandeja de entrada para confirmar.',
    'newsletter.error': 'Algo salio mal. Intentalo de nuevo.',
    'newsletter.invalid': 'Por favor ingresa un correo electronico valido.',
    'thanks.title': 'Gracias por Suscribirte!',
    'thanks.subtitle': 'Revisa tu bandeja de entrada para confirmar tu suscripcion. Te enviaremos actualizaciones semanales de herramientas PM.',
    'thanks.back': 'Volver al Inicio',
    'thanks.explore': 'Mientras tanto, explora nuestras comparaciones:',
  },
} as const;

export function getLangFromUrl(url: URL): Lang {
  const [, lang] = url.pathname.split('/');
  if (lang in ui) return lang as Lang;
  return defaultLang;
}

export function useTranslations(lang: Lang) {
  return function t(key: keyof (typeof ui)[typeof defaultLang]): string {
    return ui[lang][key] || ui[defaultLang][key];
  };
}

// Path segment translations between EN and ES
const pathSegments: Record<string, string> = {
  'alternatives': 'alternativas',
  'alternativas': 'alternatives',
  'best': 'mejor',
  'mejor': 'best',
};

export function getLocalizedPath(path: string, lang: Lang): string {
  // Translate path segments to the target language
  const segments = path.split('/').map((segment) => {
    if (lang === 'es' && segment in pathSegments && ['alternatives', 'best'].includes(segment)) {
      return pathSegments[segment];
    }
    if (lang === 'en' && segment in pathSegments && ['alternativas', 'mejor'].includes(segment)) {
      return pathSegments[segment];
    }
    return segment;
  });
  return `/${lang}${segments.join('/')}`;
}

export function getAlternateLanguage(lang: Lang): Lang {
  return lang === 'en' ? 'es' : 'en';
}
