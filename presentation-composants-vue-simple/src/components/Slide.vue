<script setup>
import CodeExample from './CodeExample.vue'

defineProps({
  slide: { type: Object, required: true }
})
</script>

<template>
  <article class="slide">
    <h1>{{ slide.title }}</h1>
    <p class="lead">{{ slide.lead }}</p>

    <ul v-if="slide.points" class="points">
      <li v-for="point in slide.points" :key="point.title">
        <strong>{{ point.title }}</strong> — {{ point.text }}
      </li>
    </ul>

    <CodeExample
      v-for="example in slide.codes"
      :key="example.title"
      :title="example.title"
      :code="example.code"
      :language="example.language"
    />

    <p v-if="slide.note" class="note">{{ slide.note }}</p>
  </article>
</template>
