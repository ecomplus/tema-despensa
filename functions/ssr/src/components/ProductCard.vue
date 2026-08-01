<!--
  Card de produto — variante Despensa (alimentício).
  Referência: mercearia natural (Mundo Verde / Zona Cerealista).

  Card de prateleira: moldura suave, imagem quadrada, e uma faixa de selos de
  restrição alimentar logo abaixo do nome — que é como este nicho é navegado.
  Quem tem restrição decide pelo selo antes do preço.

  ATENÇÃO: os selos são estáticos. Ligar de verdade depende de as restrições
  estarem cadastradas como especificação de produto. Consta nas pendências.
-->
<template>
  <article
    ref="card"
    :data-sku="product.sku"
    class="group relative mx-auto h-full max-w-[340px] py-2"
  >
    <ALink
      :href="link"
      class="flex h-full flex-col overflow-hidden rounded-lg border
      border-base-200 bg-white transition group-hover:border-primary"
    >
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

      <div class="flex grow flex-col justify-between p-4">
        <component
          :is="headingTag"
          class="line-clamp-2 text-sm font-medium leading-snug no-underline"
          :class="isActive ? 'text-base-800' : 'text-base-500'"
        >
          {{ title }}
        </component>
        <ul class="mt-2 flex flex-wrap gap-1">
          <li
            v-for="selo in ['Sem glúten', 'Vegano']"
            :key="selo"
            class="rounded-full bg-secondary-100 px-2 py-0.5
            text-[0.625rem] font-semibold text-secondary-900"
          >{{ selo }}</li>
        </ul>
        <div class="pt-2.5">
          <div v-if="isActive" class="[&_*]:font-semibold">
            <Prices :product="product" />
          </div>
          <span v-else class="bg-warning-100 text-warning-700 ui-badge">
            {{ !isInStock ? $t.i19outOfStock : $t.i19inactive }}
          </span>
        </div>
        <div v-if="isFailedToCart" class="pt-1 text-sm text-warning-800">
          {{ $t.i19someItemIsUnavailable }}
        </div>
        <button
          v-if="isActive && !hasVariations && !isFailedToCart"
          class=":uno: mt-3 w-full ui-btn-sm ui-btn-primary"
          @click.stop.prevent="loadToCart(1)"
        >
          {{ $t.i19addToCart }}
        </button>
      </div>
    </ALink>
  </article>
</template>

<script setup lang="ts">
import {
  type Props as UseProductCardProps,
  useProductCard,
} from '@@sf/composables/use-product-card';
import Prices from '~/components/Prices.vue';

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
</script>
