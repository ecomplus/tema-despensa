<!--
  Rodapé — variante Despensa (alimentício). Referência: mercearia natural.

  Fundo creme quente com uma faixa de compromissos no topo (origem, entrega,
  troca) antes das colunas. Em alimentício a dúvida que sobra no fim da página
  é de confiança — quem embala, quanto demora, o que acontece se chegar
  errado —, então o rodapé responde isso antes de listar link.
-->
<template>
  <footer class="mt-auto w-screen border-t border-base-200 bg-base-100">
    <div class="ui-section">
      <ul class="grid gap-4 border-b border-base-200 py-7 sm:grid-cols-3">
        <li v-for="c in compromissos" :key="c.t">
          <p class="font-brand text-base font-bold text-base-900">{{ c.t }}</p>
          <p class="mt-0.5 text-sm text-base-600">{{ c.d }}</p>
        </li>
      </ul>

      <div class="grid gap-8 py-9 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <slot name="logo" />
          <p v-if="$settings.description" class="mt-3 text-sm text-base-600">
            {{ $settings.description }}
          </p>
          <div class="mt-3 flex gap-2 text-base-500">
            <span v-for="(href, network) in socialNetworks" :key="network">
              <SocialNetworkLink :network="network" class="p-1 hover:text-primary">
                <template v-if="network === 'whatsapp'" #append>
                  <span class="ml-1 text-sm text-base-600">
                    {{ $settings.whatsapp }}
                  </span>
                </template>
              </SocialNetworkLink>
            </span>
          </div>
        </div>

        <div v-if="categories?.length">
          <h4 class="mb-3 font-brand text-lg font-bold text-base-900">
            {{ categoriesColTitle || $t.i19categories }}
          </h4>
          <ul class="space-y-2 text-sm">
            <li v-for="({ name, slug }, i) in categories" :key="`c-${i}`">
              <a :href="`/${slug}`" class="text-base-600 ui-link">{{ name }}</a>
            </li>
            <li><a href="/s/" class="text-base-900 ui-link">{{ $t.i19allProducts }}</a></li>
          </ul>
        </div>

        <div v-if="pageLinks?.length">
          <h4 class="mb-3 font-brand text-lg font-bold text-base-900">
            {{ pagesColTitle || $t.i19institutional }}
          </h4>
          <ul class="space-y-2 text-sm">
            <li v-for="({ title, href }, i) in pageLinks" :key="`p-${i}`">
              <ALink :href="href" class="text-base-600 ui-link">{{ title }}</ALink>
            </li>
          </ul>
        </div>

        <div v-if="$settings.phone">
          <h4 class="mb-3 font-brand text-lg font-bold text-base-900">Atendimento</h4>
          <ALink
            :href="`tel:${$settings.phone.replace(/\D/g, '')}`"
            class="text-sm text-base-700 hover:text-primary"
          >
            <i class="mr-0.5 i-phone"></i>{{ $settings.phone }}
          </ALink>
        </div>
      </div>
    </div>
    <FooterStamps :stamps="stamps" />
  </footer>
</template>

<script setup lang="ts">
import type { Categories } from '@cloudcommerce/api/types';
import type { LayoutContent } from '@@sf/content';
import { socialNetworks } from '@@sf/sf-lib';
import SocialNetworkLink from '@@sf/components/SocialNetworkLink.vue';
import FooterStamps from '~/components/FooterStamps.vue';

export type Props = {
  stamps?: LayoutContent['footer']['stamps'];
  categories?: Array<Partial<Categories> & { name: string; slug: string }>;
  categoriesColTitle?: string;
  pageLinks?: Array<{ title: string; href: string }>;
  pagesColTitle?: string;
}
defineProps<Props>();

/* Estático: viram conteúdo de CMS quando a loja for real. */
const compromissos = [
  { t: 'Validade declarada', d: 'O prazo mínimo aparece antes da compra.' },
  { t: 'Sai do CD mais próximo', d: 'Menos tempo em trânsito, menos risco.' },
  { t: 'Chegou fora do padrão?', d: 'A troca é nossa, sem você provar nada.' },
];
</script>
