---
title: "Vue3 Teleport, a Perfect Match with Pinia?!"
description: "Use Vue3's Teleport to render a component anywhere you want, and combine it with Pinia to build a global alert layer that any component can open."
coverAlt: "Vue3 Teleport"
---


> 🙋🏻‍♂️: I'd like various alerts to appear as layers under the wrapper.  
> 👨🏻‍💻: Do I have to import it in every single component..?

<img src="/images/vue/cat_teleport.jpg" />

Vue has `Teleport`, which lets you attach something anywhere and send it wherever you want!!

## 🌟 Summary

1. Create a teleport layer component.
2. Manage the data inside the layer with pinia.
3. Register the layer component in the top-level component.
4. Call it through pinia wherever you need it.

## 😋 Making a Vue Teleport

First, create the layer that will be shared.

```html
<div id="popWrapper" class="toast-popup">
  <div id="popContainer" class="popup-box" role="dialog">
    <h2 class="title-popup">{{ title }}</h2>
    <p class="text-popup" v-html="content" />
    <div class="btn-area02">
      <div v-if="btnType === 2" class="btn-unit04">
        <a @click="onCancel?.(), store.closeLayer?.()">
          <strong>{{ cancel }}</strong>
        </a>
      </div>
      <div class="btn-unit01">
        <a @click="onConfirm?.(), store.closeLayer?.()">
          <strong>{{ confirm }}</strong>
        </a>
      </div>
    </div>
  </div>
</div>
```

The functions and variables used in the markup above will be values controlled through pinia.

Now wrap the markup above in the `<Teleport>` component.

```html
<Teleport v-if="isOpen" to="#container"> ... </Teleport>
```

The to attribute specifies which element it gets attached to.

```javascript
<script setup>
import { useLayerStore } from '@/stores/useLayerStore';
import { storeToRefs } from 'pinia';

const store = useLayerStore();

const {
  isOpen,
  title,
  content,
  btnType,
  confirm,
  cancel,
  onConfirm,
  onCancel,
} = storeToRefs(store);
</script>
```

storeToRefs keeps the reactivity.

## 🐣 Managing state with Pinia

Create a `stores/useLayerStore.js` file and write the following.

```javascript
import { defineStore } from "pinia";
import { computed, ref } from "vue";
export const useLayerStore = defineStore("layer", () => {
  const state = ref({
    isOpen: false,
    title: "",
    content: "",
    confirm: "확인",
    cancel: "",
    btnType: 1,
    onConfirm: null,
    onCancel: null,
    typeClass: "toast-popup",
  });

  // getter
  const isOpen = computed(() => state.value.isOpen);
  const title = computed(() => state.value.title);
  const content = computed(() => state.value.content);
  const btnType = computed(() => state.value.btnType);
  const confirm = computed(() => state.value.confirm);
  const cancel = computed(() => state.value.cancel);
  const onConfirm = computed(() => state.value.onConfirm);
  const onCancel = computed(() => state.value.onCancel);
  const typeClass = computed(() => state.value.typeClass);

  // action
  function openLayer(data) {
    state.value.isOpen = !state.value.isOpen;
    state.value.title = data.title;
    state.value.content = data.content;
    state.value.confirm = data.confirm ?? state.value.confirm;
    state.value.cancel = data.cancel ?? state.value.cancel;
    state.value.btnType = data.btnType || 1;
    state.value.onConfirm = data.onConfirm;
    state.value.onCancel = data.onCancel;
    state.value.typeClass = data.typeClass;
  }
  function closeLayer() {
    state.value.isOpen = false;
  }

  return {
    isOpen,
    title,
    content,
    btnType,
    confirm,
    cancel,
    onConfirm,
    onCancel,
    typeClass,
    openLayer,
    closeLayer,
  };
});
```

Now you can call the `openLayer` function from any component to show the layer!

```javascript
import { useLayerStore } from "@/stores/useLayerStore";

const { openLayer } = useLayerStore();

openLayer({
  title: "안내",
  content: `내용`,
  btnType: 2,
  confirm: "회원가입",
  onConfirm: () => {
    router.push("/signup");
  },
  cancel: "취소",
});
```
