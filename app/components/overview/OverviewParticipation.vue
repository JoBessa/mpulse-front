<script setup lang="ts">
interface GuildParticipation {
  attendanceRate: number   // 0-100
  activePlayers: number
  totalRoster: number
  absentCount: number      // nb joueurs absents fréquents
}

const props = defineProps<{
  participation: GuildParticipation
}>()

const attendanceColor = computed(() => {
  if (props.participation.attendanceRate >= 80) return 'success'
  if (props.participation.attendanceRate >= 60) return 'warning'
  return 'error'
})
</script>

<template>
  <UPageCard
    title="Participation"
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
        {{ props.participation.activePlayers }}/{{ props.participation.totalRoster }}
      </UBadge>
    </div>

    <div class="flex flex-col gap-3 mt-1">
      <div class="flex items-end gap-2">
        <p class="text-4xl font-bold text-highlighted leading-none">
          {{ props.participation.attendanceRate }}
        </p>
        <p class="text-lg text-muted leading-none mb-0.5">%</p>
        <UBadge
          v-if="props.participation.absentCount > 0"
          color="warning"
          variant="subtle"
          class="text-xs ml-auto"
          icon="i-lucide-user-x"
        >
          {{ props.participation.absentCount }} absents
        </UBadge>
        <UBadge v-else color="success" variant="subtle" class="text-xs ml-auto" icon="i-lucide-check">
          Complet
        </UBadge>
      </div>

      <UProgress
        :model-value="props.participation.attendanceRate"
        :max="100"
        :color="attendanceColor"
        size="sm"
      />

      <p class="text-xs text-muted leading-none">
        Actifs · <span class="text-default">{{ props.participation.activePlayers }} joueurs</span> ces 7 derniers jours
      </p>
    </div>
  </UPageCard>
</template>