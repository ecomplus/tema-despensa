<template>
  <div
    class="mx-auto overflow-x-hidden"
    :class="hasHeader
      ? 'grid grid-cols-1 sm:grid-cols-2 items-center sm:items-stretch'
      : null"
  >
    <ALink
      :href="href"
      :class="hasHeader
        ? 'sm:order-last sm:relative sm:block sm:h-full sm:overflow-hidden'
          + ' [&_img]:max-w-full sm:[&_img]:max-w-none'
          + ' [&_img]:aspect-video sm:[&_img]:aspect-auto'
          + ' sm:[&_img]:absolute sm:[&_img]:inset-0'
          + ' sm:[&_img]:h-full sm:[&_img]:w-full'
          + ' [&_img]:object-cover'
        : '[&_img]:max-w-full'"
    >
      <slot name="picture" />
    </ALink>
    <!--
      `headerOverlap`: o header é transparente e fica ABSOLUTO sobre o hero na
      home, então não empurra nada. Sem reserva de espaço, um título de três
      linhas cresce para cima e passa por baixo do logo. Reservamos aqui, na
      coluna de texto, e não no grid inteiro — a imagem precisa continuar
      encostando no topo, senão o arquétipo do header transparente se perde.

      144px = tarja (~28) + header (pt-8 + logo de 50 + pb-5 = 102) e uma folga.
    -->
    <div
      v-if="hasHeader"
      class="mb-3 p-12 sm:mb-0 sm:flex sm:flex-col sm:justify-center xl:ps-32"
      :class="headerOverlap ? 'sm:pt-36' : null"
    >
      <Component
        v-if="parsedTitle"
        :is="headingTag"
        class="mt-1 ui-title"
      >
        {{ parsedTitle }}
      </Component>
      <p v-if="parsedSubtitle" class="mt-4 text-lg md:mt-6">
        {{ parsedSubtitle }}
      </p>
      <ALink
        v-if="parsedButtonText"
        :href="buttonLink"
        class="mt-7 min-w-[150px] self-start ui-btn-lg ui-btn-contrast md:mt-10"
      >
        {{ parsedButtonText }}
      </ALink>
    </div>
  </div>
</template>

<script setup lang="ts">
import {
  type Props as UseBannerProps,
  useBanner,
} from '@@sf/composables/use-banner';

export type Props = UseBannerProps & {
  headingTag?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  /* Reserva espaço para o header transparente sobreposto. Ver comentário no template. */
  headerOverlap?: boolean;
}
const props = withDefaults(defineProps<Props>(), {
  headingTag: 'h3',
  headerOverlap: false,
});
const {
  hasHeader,
  parsedTitle,
  parsedSubtitle,
  parsedButtonText,
} = useBanner(props);
</script>
