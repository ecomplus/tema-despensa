import { fileURLToPath } from 'node:url';
// Ícones: traço quente e arredondado; é o mesmo pacote da Tia Sônia, do mesmo nicho.
import { icons as iLucide } from '@iconify-json/lucide';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
process.env.STOREFRONT_BASE_DIR = __dirname;

// eslint-disable-next-line import/first
import { genTailwindConfig } from '@cloudcommerce/storefront/config/storefront.tailwind.mjs';

/*
 * Tema da variante "Despensa" (nicho alimentício).
 *
 * As cores de marca (primary/secondary) NÃO vêm daqui: são lidas de
 * `content/settings.json` pelo próprio `genTailwindConfig`, para continuarem
 * editáveis pelo CMS. Aqui fica só o que o CMS não expõe — a escala neutra,
 * o raio de borda e os ícones.
 *
 * A escala neutra é quente (creme/areia) em vez de cinza, derivada da paleta
 * do nicho em `www.e-com.plus/src/config/brands.ts` (marca `despensa`):
 * surface #fffdf8, surfaceAlt #f6efe2, border #e8ddc9, inkSoft #6b6355,
 * ink #2e2a21. É o que faz a loja inteira "esquentar", não só os botões.
 *
 * TODO: validar com a identidade final — a paleta em brands.ts é placeholder
 * e, diferente da de beleza, não veio de levantamento de temas campeões do
 * nicho.
 */
const themeOptions = {
  generalIconSets: [iLucide],
  /*
   * O pacote apelida `i-close` para `x-mark`, nome do heroicons. No conjunto
   * deste tema ele se chama `x`: sem o apelido o botão de fechar do menu,
   * da busca e do carrinho sai vazio, e o build só avisa no meio do log.
   */
  iconAliases: { close: 'x' },
  baseColor: {
    50: '#fffdf8',
    100: '#f9f3e8',
    200: '#ece2cd',
    300: '#d9cbb0',
    400: '#b9a98c',
    500: '#948567',
    600: '#756855',
    700: '#5c5245',
    800: '#453e35',
    900: '#2e2a21',
    950: '#1c1a15',
  },
};

const tailwindConfig = genTailwindConfig(themeOptions);

// Cantos suaves: alimento artesanal não combina com caixa de canto vivo.
tailwindConfig.theme.extend.borderRadius = {
  ...tailwindConfig.theme.extend.borderRadius,
  DEFAULT: '0.5rem',
};

export default {
  ...tailwindConfig,
  themeOptions,
};
