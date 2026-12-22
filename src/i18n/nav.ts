import type { useTranslations } from './ui';

/** Main menu, shared by the header and the footer of the inner pages. */
export function getNav(t: ReturnType<typeof useTranslations>) {
  return [
    { href: t('nav.href.residencia'), label: t('nav.residencia') },
    { href: t('nav.href.anteriores'), label: t('nav.anteriores') },
    { href: t('nav.href.para_quen'), label: t('nav.para_quen') },
    { href: t('nav.href.blog'), label: t('nav.blog') },
    { href: t('nav.href.faq'), label: t('nav.faq') },
    { href: t('nav.href.sobre_nos'), label: t('nav.sobre_nos') },
  ];
}
