<!--
  Ficha de alimento: o que pode, o que não pode, de onde veio e quanto custa
  por 100 g.

  As características aparecem como selo porque são critério de exclusão: quem
  tem restrição para aqui antes de olhar preço. Só entra o que está no cadastro;
  ausência de selo não é promessa de ausência do alérgeno, e o aviso diz isso.
-->
<template>
  <div class="grid gap-4">
    <ul v-if="selos.length" class="flex flex-wrap gap-2">
      <li
        v-for="selo in selos"
        :key="selo"
        class="flex items-center gap-1.5 rounded-full border-2
        border-secondary/50 px-3 py-1 text-sm font-bold text-secondary-800"
      >
        <i :class="iconeSelo(selo)"></i>
        {{ selo }}
      </li>
    </ul>
    <dl class="grid grid-cols-3 gap-3 border-y-2 border-dotted border-base-300 py-4">
      <div v-for="{ rotulo, texto } in linhas" :key="rotulo">
        <dt class="text-xs text-base-600">{{ rotulo }}</dt>
        <dd class="mt-0.5 text-base font-bold leading-tight text-base-900">{{ texto }}</dd>
      </div>
    </dl>
    <p class="text-xs text-base-600">
      Alergia ou intolerância? Leia sempre a lista de ingredientes e os
      alérgenos da embalagem que você recebeu.
    </p>
  </div>
</template>

<script setup lang="ts">
import type { Products } from '@cloudcommerce/api/types';
import { formatMoney, price as getPrice } from '@ecomplus/utils';
import { listaSpec, medidaSpec, textoSpec } from '~/lib/specs';

export type Props = { product: Products }
const props = defineProps<Props>();
const specs = computed(() => props.product.specifications);
const selos = computed(() => listaSpec(specs.value, 'restricao'));
const iconeSelo = (selo: string) => {
  if (/glúten/i.test(selo)) return 'i-lucide-wheat-off';
  if (/vegan|vegetar/i.test(selo)) return 'i-lucide-leaf';
  if (/açúcar/i.test(selo)) return 'i-lucide-candy-off';
  if (/integral/i.test(selo)) return 'i-lucide-wheat';
  return 'i-lucide-sprout';
};
const linhas = computed(() => {
  const medida = medidaSpec(specs.value, 'peso');
  return [
    { rotulo: medida?.isVolume ? 'Volume' : 'Peso líquido', texto: textoSpec(specs.value, 'peso') },
    {
      rotulo: medida?.isVolume ? 'Por 100 ml' : 'Por 100 g',
      texto: medida ? formatMoney((getPrice(props.product) / medida.base) * 100) : '',
    },
    { rotulo: 'Origem', texto: textoSpec(specs.value, 'origem') },
  ].filter(({ texto }) => texto);
});
</script>
