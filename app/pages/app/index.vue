<script setup lang="ts">
import type { DropdownMenuItem } from '@nuxt/ui'
import { CONTENT_TYPE_OPTIONS, DIFFICULTY_OPTIONS, type ContentType, type Difficulty } from '~/types/overview'

 
const { isNotificationsSlideoverOpen } = useDashboard()
 
const items = [[
  { label: 'New mail',     icon: 'i-lucide-send',      to: '/inbox'     },
  { label: 'New customer', icon: 'i-lucide-user-plus',  to: '/customers' },
]] satisfies DropdownMenuItem[][]
 
// ---------------------------------------------------------------------------
// Toolbar selects
// ---------------------------------------------------------------------------
 
const contentType = ref<ContentType>('raid')
const difficulty  = ref<Difficulty>('mm')
 
// Reset difficulty when content type changes
watch(contentType, () => {
  difficulty.value = DIFFICULTY_OPTIONS[contentType.value][0]!.value
})
 
const difficultyOptions = computed(() => DIFFICULTY_OPTIONS[contentType.value])
 
// ---------------------------------------------------------------------------
// Overview cards data
// ---------------------------------------------------------------------------
 
const raidProgress = {
  difficulty: 'MM',
  value: 7,
  oldWeekProgress: 4,
  maxProgress: 9,
  lastBoss: 'Manticore',
  lastKillAgo: 'il y a 5j',
}
 
const mythicPlusActivity = {
  highestKey: 22,
  highestDungeon: 'Ara-Kara',
  timedRuns: 27,
  totalRuns: 34,
  weeklyRuns: 34,
}
 
const guildPerformance = {
  averageDps: 142500,
  topPerformer: 'Zyhariel',
  topPerformerClass: 'Augmentation Evoker',
  killRate: 78,
  vsLastWeekDps: 8,
}
 
const guildParticipation = {
  attendanceRate: 82,
  activePlayers: 18,
  totalRoster: 25,
  absentCount: 2,
}

</script>

<template>
  <UDashboardPanel id="overview">
    <template #header>
      <UDashboardNavbar title="Overview" :ui="{ right: 'gap-3' }">
        <template #leading>
          <UDashboardSidebarCollapse />
        </template>

        <template #right>
          <UTooltip text="Notifications" :shortcuts="['N']">
            <UButton
              color="neutral"
              variant="ghost"
              square
              @click="isNotificationsSlideoverOpen = true"
            >
              <UChip color="error" inset>
                <UIcon name="i-lucide-bell" class="size-5 shrink-0" />
              </UChip>
            </UButton>
          </UTooltip>

          <UDropdownMenu :items="items">
            <UButton icon="i-lucide-plus" size="md" class="rounded-full" />
          </UDropdownMenu>
        </template>
      </UDashboardNavbar>
    </template>

    <template #body>
      <UPageGrid class="lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-px">
        <OverviewRaidProgress :progress="raidProgress" />
        <OverviewMythicPlus :activity="mythicPlusActivity" />
        <OverviewPerformance :performance="guildPerformance" />
        <OverviewParticipation :participation="guildParticipation" />
      </UPageGrid>
        <OverviewGuildChart
          :content-type="contentType"
          :difficulty="difficulty"
        />
        <OverviewGuildRoster />
    </template>
  </UDashboardPanel>
</template>
