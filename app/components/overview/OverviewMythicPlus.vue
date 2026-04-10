<script setup lang="ts">
interface MythicPlusActivity {
  highestKey: number
  highestDungeon: string
  timedRuns: number
  totalRuns: number
  weeklyRuns: number
}

const props = defineProps<{
  activity: MythicPlusActivity
}>()

const timedPercent = computed(() =>
  props.activity.totalRuns === 0
    ? 0
    : Math.round((props.activity.timedRuns / props.activity.totalRuns) * 100)
)

const timedColor = computed(() => {
  if (timedPercent.value >= 75) return 'success'
  if (timedPercent.value >= 50) return 'warning'
  return 'error'
})
</script>

<template>
  <UPageCard
    title="Mythic+"
    variant="subtle"
    class="relative hover:z-1 cursor-pointer"
    :ui="{
      container: 'sm:p-4',
      wrapper: 'items-start',
      title: 'font-normal text-muted text-xs uppercase tracking-wide'
    }"
  >
    <div class="absolute top-3 right-3">
      <UBadge color="secondary" variant="soft" class="text-xs font-medium">
        {{ props.activity.weeklyRuns }} runs
      </UBadge>
    </div>

    <div class="flex flex-col gap-3 mt-1">
      <div class="flex items-end gap-2">
        <p class="text-4xl font-bold text-highlighted leading-none">
          +{{ props.activity.highestKey }}
        </p>
        <UBadge :color="timedColor" variant="subtle" class="text-xs ml-auto">
          {{ timedPercent }}% timés
        </UBadge>
      </div>

      <UProgress :model-value="timedPercent" :max="100" :color="timedColor" size="sm" />

      <p class="text-xs text-muted leading-none">
        Best · <span class="text-default">{{ props.activity.highestDungeon }}</span>
      </p>
    </div>
  </UPageCard>
</template>