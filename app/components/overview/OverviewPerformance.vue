<script setup lang="ts">
interface GuildPerformance {
  averageDps: number
  topPerformer: string
  topPerformerClass: string
  killRate: number        // % pulls => kill (0-100)
  vsLastWeekDps: number  // delta % vs semaine précédente
}

const props = defineProps<{
  performance: GuildPerformance
}>()

const trendUp = computed(() => props.performance.vsLastWeekDps >= 0)

const formatK = (n: number) =>
  n >= 1000 ? `${(n / 1000).toFixed(1)}k` : String(n)

const deltaLabel = computed(() => {
  const v = props.performance.vsLastWeekDps
  return `${v >= 0 ? '+' : ''}${v}%`
})
</script>

<template>
  <UPageCard
    title="Performance"
    variant="subtle"
    class="relative hover:z-1 cursor-pointer"
    :ui="{
      container: 'sm:p-4',
      wrapper: 'items-start',
      title: 'font-normal text-muted text-xs uppercase tracking-wide'
    }"
  >
    <div class="absolute top-3 right-3">
      <UBadge
        :color="trendUp ? 'success' : 'error'"
        variant="subtle"
        class="text-xs font-medium"
        :icon="trendUp ? 'i-lucide-trending-up' : 'i-lucide-trending-down'"
      >
        {{ deltaLabel }} DPS
      </UBadge>
    </div>

    <div class="flex flex-col gap-3 mt-1">
      <div class="flex items-end gap-2">
        <p class="text-4xl font-bold text-highlighted leading-none">
          {{ formatK(props.performance.averageDps) }}
        </p>
        <p class="text-lg text-muted leading-none mb-0.5">DPS moy.</p>
      </div>

      <UProgress
        :model-value="props.performance.killRate"
        :max="100"
        color="primary"
        size="sm"
      />

      <p class="text-xs text-muted leading-none">
        Top · <span class="text-default">{{ props.performance.topPerformer }}</span>
        <span class="text-muted"> · {{ props.performance.topPerformerClass }}</span>
      </p>
    </div>
  </UPageCard>
</template>