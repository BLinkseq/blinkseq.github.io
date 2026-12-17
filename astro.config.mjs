// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightUiTweaks from 'starlight-ui-tweaks'
import starlightScrollToTop from 'starlight-scroll-to-top'

export default defineConfig({
	site: 'https://blinkseq.github.io',
	integrations: [
    starlight({
      customCss: [
        './src/style/global.css',
        './src/style/colors.css',
        './src/style/tables.css',
        '@fontsource/opendyslexic/400.css',
        '@fontsource/opendyslexic/400-italic.css',
        '@fontsource/opendyslexic/700.css',
        '@fontsource/opendyslexic/700-italic.css',
      ],
      title: '',
      logo: { 
		  src: '/src/assets/logo.svg',
	      replacesTitle: true,
	  },
      favicon: '/favicon.png',
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/BLinkseq' }],
      plugins: [starlightUiTweaks({
        navbarLinks: [
          { label: "Genomics Innovation", href: "https://www.biotech.cornell.edu/about-us/people/400"},
          { label: "Harpy", href: "https://blinkseq.github.io/harpy" },
          { label: "Contact", href: "https://blinkseq.github.io/about/contact" }
        ],
      }),
        starlightScrollToTop({
          showProgressRing: true,
          progressRingColor: '#f150ae',
          borderRadius: '50',
        }),
      ],
      sidebar: [
        {
          label: 'About',
          items: [{ autogenerate: { directory: 'about' } }],
        },
        {
          label: 'Linked Reads',
          items: [{ autogenerate: { directory: 'linkedreads' } },],
        },
        {
					label: 'Protocols',
					items: [{ autogenerate: { directory: 'protocols' } }],
				},
			],
      components: {
       TwoColumnContent: "./src/components/RightTocToggle.astro",
      },
      head: [ // toggling accessbility fonts
        {
          tag: 'script',
          content: `
      try {
        const font = localStorage.getItem('accessbility-site-font');
        if (['atkinson', 'lexend', 'opendyslexic'].includes(font)) {
          document.documentElement.dataset.siteFont = font;
        }
      } catch {}
    `,
        },
        {
          tag: 'link',
          attrs: {
            rel: 'stylesheet',
            href: 'https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible+Next:ital,wght@0,200..800;1,200..800&family=Lexend:wght@100..900&display=swap',
          },
        },
      ],
		}),
	],
});
