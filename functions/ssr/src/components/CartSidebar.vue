<!--
  Carrinho — variante Despensa (alimentício).

  Puxa para o carrinho o argumento do hero: procedencia e validade. Cada
  pedido mostra a janela minima de validade e a nota de embalagem termica,
  que sao as duvidas que travam a compra de comida online.

  Ambas as linhas sao estaticas: validade por lote nao esta cadastrada nos
  produtos desta demo.
-->
<template>
  <aside class="flex h-screen flex-col bg-white">
    <header class="flex items-center justify-between bg-primary px-5 py-4">
      <span class="font-brand text-xl text-white">
        {{ $t.i19myShoppingCart }}
      </span>
      <span class="rounded-full bg-white/25 px-2.5 py-0.5 text-sm font-bold
        text-white">
        {{ totalItems }}
      </span>
    </header>
    <article class="grow overflow-y-auto bg-base-50">
      <div v-if="freeShippingFromValue" class="px-4 py-3 text-center text-sm">
        <template v-if="freeShippingFromValue > shoppingCart.subtotal">
          {{ $t.i19add$1ToEarn.replace('$1',
            $money(freeShippingFromValue - shoppingCart.subtotal)) }}
          <strong class="lowercase">{{ $t.i19freeShipping }}</strong>
        </template>
        <template v-else>
          {{ $t.i19freeShippingFrom }} {{ $money(freeShippingFromValue) }}
        </template>
      </div>
      <ul class="flex flex-col-reverse px-4 pb-2 pt-3">
        <li v-for="(item, i) in shoppingCart.items" :key="item._id || i">
          <CartItem :item="item" class="mb-3 rounded-sm bg-white p-3" />
        </li>
      </ul>
      <CartSuggestedProducts
        v-if="suggestedProductIds.length"
        :ordered-product-ids="suggestedProductIds"
      />
    </article>
    <footer class="border-t border-base-200 px-5 py-4">
      <div class="rounded-sm bg-success-50 px-3 py-2 text-xs text-success-800">
        Validade mínima de 6 meses garantida no envio
      </div>
      <div class="mt-3 flex items-baseline justify-between">
        <span class="text-sm text-base-600">{{ $t.i19subtotal }}</span>
        <Prices :price="shoppingCart.subtotal" class="text-xl font-semibold" />
      </div>
      <p class="mt-1 text-xs text-base-500">
        Refrigerados seguem em embalagem térmica.
      </p>
      <CheckoutLink
        to="checkout"
        class="mt-4 block w-full rounded-sm bg-primary py-4 text-center text-sm
        font-bold text-white no-underline transition hover:brightness-110"
      >
        {{ $t.i19checkout }}
      </CheckoutLink>
      <a
        href="#"
        @click.prevent="emit('close')"
        class="mt-3 block text-center text-sm text-base-500 ui-link"
      >
        {{ $t.i19continueShopping }}
      </a>
    </footer>
  </aside>
</template>

<script setup lang="ts">
import { freeShippingFromValue } from "@@sf/state/modules-info";
import { shoppingCart, totalItems } from "@@sf/state/shopping-cart";
import CheckoutLink from "@@sf/components/CheckoutLink.vue";
import Prices from "~/components/Prices.vue";
import CartItem from "~/components/CartItem.vue";
import CartSuggestedProducts from "~/components/CartSuggestedProducts.vue";
import { suggestedProductIds } from "~/state/cart-suggested-products";

const emit = defineEmits(["close"]);
</script>
