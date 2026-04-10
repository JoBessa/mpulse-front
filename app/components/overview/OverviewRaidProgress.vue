<script setup lang="ts">
interface RaidProgress {
  difficulty: string
  value: number
  oldWeekProgress: number
  maxProgress: number
  lastBoss: string
  lastKillAgo: string
}

const props = defineProps<{
  progress: RaidProgress
}>()

const weekDelta = computed(() => props.progress.value - props.progress.oldWeekProgress)
const trendUp = computed(() => weekDelta.value > 0)
</script>

<template>
  <UPageCard
    title="Raid Progress"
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
        {{ props.progress.difficulty }}
      </UBadge>
    </div>

    <div class="flex flex-col gap-3 mt-1">
      <!-- Stat principale -->
      <div class="flex items-end gap-2">
        <p class="text-4xl font-bold text-highlighted leading-none">
          {{ props.progress.value }}
        </p>
        <p class="text-lg text-muted leading-none mb-0.5">
          /{{ props.progress.maxProgress }}
        </p>
        <UBadge
          :color="trendUp ? 'success' : 'neutral'"
          variant="subtle"
          class="text-xs ml-auto"
          :icon="trendUp ? 'i-lucide-trending-up' : 'i-lucide-minus'"
        >
          {{ weekDelta > 0 ? `+${weekDelta}` : weekDelta }} ce reset
        </UBadge>
      </div>

      <!-- Progress bar -->
      <UProgress
        :model-value="props.progress.value"
        :max="props.progress.maxProgress"
        color="primary"
        size="sm"
      />

      <!-- Footer -->
      <p class="text-xs text-muted leading-none">
        Last kill · <span class="text-default">{{ props.progress.lastBoss }}</span> {{ props.progress.lastKillAgo }}
      </p>
    </div>
  </UPageCard>
</template>