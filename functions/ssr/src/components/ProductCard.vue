<!--
  Card de produto — variante Despensa (alimentício).
  Referência: mercearia natural (Mundo Verde / Zona Cerealista).

  Card de prateleira: moldura suave, imagem quadrada, e uma faixa de selos de
  restrição alimentar logo abaixo do nome — que é como este nicho é navegado.
  Quem tem restrição decide pelo selo antes do preço.

  SELETOR DE QUANTIDADE: só nos nichos de recompra conhecida, onde ninguém abre
  a ficha para decidir — aqui, granola e mercearia se compram três de uma vez.
  Ele fica FORA do `ALink`: input dentro de `<a>` navega ao clicar, e a moldura
  do card por isso passou do link para a div que envolve os dois.

  Os selos vêm de `specifications.restricao` e o preço por 100 g é calculado de
  `specifications.peso`. Selo de alergênico NUNCA pode ter valor padrão: "sem
  glúten" num produto com aveia é risco à saúde de quem compra.
-->
<template>
  <article
    ref="card"
    :data-sku="product.sku"
    class="group relative mx-auto h-full max-w-[340px] py-2"
  >
    <div
      class="flex h-full flex-col overflow-hidden rounded-lg border
      border-base-200 bg-white transition group-hover:border-primary"
    >
      <ALink :href="link" class="flex grow flex-col">
        <div class="relative bg-base-50">
          <span v-if="images?.length" class="text-xs text-opacity-70">
            <AImg
              :picture="images[0]"
              :alt="title"
              class="block aspect-square w-full object-cover"
            />
          </span>
          <div v-else class="aspect-square w-full bg-base-100" />
          <span
            v-if="discountPercentage"
            class=":uno: absolute left-2.5 top-2.5 z-20 rounded-full bg-primary
            px-2.5 py-0.5 text-xs font-semibold text-on-primary"
          >
            -{{ discountPercentage }}%
          </span>
        </div>

        <div class="flex grow flex-col p-4 [&>:last-child]:mt-auto">
          <component
            :is="headingTag"
            class="line-clamp-2 text-sm font-medium leading-snug no-underline"
            :class="isActive ? 'text-base-800' : 'text-base-500'"
          >
            {{ title }}
          </component>
          <ul v-if="selos.length" class="mt-2 flex flex-wrap gap-1">
            <li
              v-for="selo in selos"
              :key="selo"
              class="rounded-full bg-secondary-100 px-2 py-0.5
              text-[0.625rem] font-semibold text-secondary-900"
            >{{ selo }}</li>
          </ul>
          <div class="pt-2.5">
            <div v-if="isActive" class="[&_*]:font-semibold">
              <Prices :product="product" />
              <p v-if="precoPorMedida" class="mt-0.5 text-xs text-base-500">
                {{ precoPorMedida }}
              </p>
            </div>
            <span v-else class="bg-warning-100 text-warning-700 ui-badge">
              {{ !isInStock ? $t.i19outOfStock : $t.i19inactive }}
            </span>
          </div>
        </div>
      </ALink>

      <div v-if="isActive && !hasVariations" class="px-4 pb-4">
        <div v-if="isFailedToCart" class="text-sm text-warning-800">
          {{ $t.i19someItemIsUnavailable }}
        </div>
        <div v-else class="flex items-center gap-2">
          <QuantitySelector v-model="quantityToAdd" />
          <button
            class=":uno: w-full ui-btn-sm ui-btn-primary"
            :aria-label="`${$t.i19addToCart}: ${title}`"
            @click.stop.prevent="loadToCart(quantityToAdd)"
          >
            Adicionar
          </button>
        </div>
      </div>
    </div>
  </article>
</template>

<script setup lang="ts">
import { formatMoney, price as getPrice } from '@ecomplus/utils';
import {
  type Props as UseProductCardProps,
  useProductCard,
} from '@@sf/composables/use-product-card';
import { listaSpec, medidaSpec, useSpecs } from '~/lib/specs';
import Prices from '~/components/Prices.vue';
import QuantitySelector from '~/components/QuantitySelector.vue';

export type Props = UseProductCardProps & {
  headingTag?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
}
const props = withDefaults(defineProps<Props>(), {
  headingTag: 'h3',
});
const {
  product,
  title,
  link,
  images,
  isInStock,
  isActive,
  discountPercentage,
  hasVariations,
  loadToCart,
  isFailedToCart,
} = useProductCard(props as UseProductCardProps);
const card = ref<HTMLElement | null>(null);

const specs = useSpecs(product);
const selos = computed(() => listaSpec(specs.value, 'restricao').slice(0, 2));
const precoPorMedida = computed(() => {
  const medida = medidaSpec(specs.value, 'peso');
  if (!medida) return '';
  const valor = formatMoney((getPrice(product) / medida.base) * 100);
  return `${valor} por 100 ${medida.isVolume ? 'ml' : 'g'}`;
});

const quantityToAdd = ref(1);
</script>
