<script setup>
defineProps({
  code: { type: String, required: true },
  title: String,
  language: { type: String, default: 'vue' }
})
</script>

<template>
  <figure class="code">
    <figcaption>
      <span>{{ title }}</span>
      <span class="lang">{{ language }}</span>
    </figcaption>
    <pre><code>{{ code }}</code></pre>
  </figure>
</template>
