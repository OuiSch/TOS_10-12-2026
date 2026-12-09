<script setup>
import { computed, ref, onMounted, onUnmounted, watch } from 'vue'
import Slide from './components/Slide.vue'
import Navigation from './components/Navigation.vue'
import ProgressBar from './components/ProgressBar.vue'
import { slides } from './slides/presentation.js'

const currentIndex = ref(0)
const currentSlide = computed(() => slides[currentIndex.value])
const progress = computed(() => ((currentIndex.value + 1) / slides.length) * 100)

function next() {
  if (currentIndex.value < slides.length - 1) currentIndex.value++
}

function previous() {
  if (currentIndex.value > 0) currentIndex.value--
}

function handleKeydown(event) {
  if (event.key === 'ArrowRight') next()
  else if (event.key === 'ArrowLeft') previous()
}

watch(currentIndex, () => window.scrollTo(0, 0))
onMounted(() => window.addEventListener('keydown', handleKeydown))
onUnmounted(() => window.removeEventListener('keydown', handleKeydown))
</script>

<template>
  <div class="layout">
    <aside class="sidebar">
      <strong>Vue.js — Composants</strong>
      <button
        v-for="(slide, index) in slides"
        :key="slide.id"
        :class="{ active: index === currentIndex }"
        @click="currentIndex = index"
      >
        {{ index + 1 }}. {{ slide.navTitle }}
      </button>
    </aside>

    <main>
      <ProgressBar :progress="progress" />
      <Slide :key="currentSlide.id" :slide="currentSlide" />
      <Navigation
        :current="currentIndex"
        :total="slides.length"
        @previous="previous"
        @next="next"
      />
    </main>
  </div>
</template>
