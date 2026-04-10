<script setup lang="ts">
import {
  VisXYContainer,
  VisLine,
  VisArea,
  VisAxis,
  VisCrosshair,
  VisTooltip,
} from '@unovis/vue'

const cardRef = useTemplateRef<HTMLElement | null>('cardRef')
const { width } = useElementSize(cardRef)

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

type Mode = 'raid' | 'mythic_plus'

interface DataPoint {
  ts: number
  date: string
  bossKills: number
  avgKeyLevel: number
  runs: number
}

// ---------------------------------------------------------------------------
// Données exemple — remplacer par useFetch / useAsyncData
// ---------------------------------------------------------------------------

const raw: DataPoint[] = [
  { ts: new Date('2025-04-03').getTime(), date: '03/04', bossKills: 0, avgKeyLevel: 17.2, runs: 8  },
  { ts: new Date('2025-04-04').getTime(), date: '04/04', bossKills: 0, avgKeyLevel: 18.5, runs: 12 },
  { ts: new Date('2025-04-05').getTime(), date: '05/04', bossKills: 0, avgKeyLevel: 16.8, runs: 5  },
  { ts: new Date('2025-04-06').getTime(), date: '06/04', bossKills: 2, avgKeyLevel: 19.1, runs: 15 },
  { ts: new Date('2025-04-07').getTime(), date: '07/04', bossKills: 3, avgKeyLevel: 20.4, runs: 18 },
  { ts: new Date('2025-04-08').getTime(), date: '08/04', bossKills: 1, avgKeyLevel: 18.9, runs: 9  },
  { ts: new Date('2025-04-09').getTime(), date: '09/04', bossKills: 1, avgKeyLevel: 19.7, runs: 11 },
  { ts: new Date('2025-04-10').getTime(), date: '10/04', bossKills: 0, avgKeyLevel: 17.5, runs: 7  },
  { ts: new Date('2025-04-11').getTime(), date: '11/04', bossKills: 0, avgKeyLevel: 21.0, runs: 14 },
  { ts: new Date('2025-04-12').getTime(), date: '12/04', bossKills: 0, avgKeyLevel: 18.2, runs: 6  },
  { ts: new Date('2025-04-13').getTime(), date: '13/04', bossKills: 3, avgKeyLevel: 22.0, runs: 20 },
  { ts: new Date('2025-04-14').getTime(), date: '14/04', bossKills: 2, avgKeyLevel: 20.8, runs: 16 },
  { ts: new Date('2025-04-15').getTime(), date: '15/04', bossKills: 1, avgKeyLevel: 19.3, runs: 10 },
  { ts: new Date('2025-04-16').getTime(), date: '16/04', bossKills: 1, avgKeyLevel: 20.1, runs: 13 },
]

// ---------------------------------------------------------------------------
// Switch Raid / Mythic+
// ---------------------------------------------------------------------------

const mode = ref<Mode>('mythic_plus')

const modeOptions: { label: string; value: Mode }[] = [
  { label: 'Raid',     value: 'raid'        },
  { label: 'Mythic+', value: 'mythic_plus' },
]

// ---------------------------------------------------------------------------
// Accesseurs Unovis — fonctions stables (pas de computed pour les accesseurs)
// ---------------------------------------------------------------------------

const x = (d: DataPoint) => d.ts

// Accesseurs séparés — UNE VisLine + UNE VisArea par métrique
const yKey  = (d: DataPoint) => d.avgKeyLevel
const yRuns = (d: DataPoint) => d.runs
const yBoss = (d: DataPoint) => d.bossKills

// ---------------------------------------------------------------------------
// Axis X — tickValues sur les timestamps exacts du dataset
// Unovis interpole les ticks, donc on lui fournit les valeurs exactes
// pour éviter que xTickFormat retourne '' sur des timestamps interpolés
// ---------------------------------------------------------------------------

// On affiche 1 label sur 2 pour éviter la surcharge

const xTickFormat = (_ts: number, i: number) => {
  return raw[i]?.date ?? ''
}

const yTickFormat = (v: number) => String(Math.round(v))

// ---------------------------------------------------------------------------
// Crosshair tooltip
// ---------------------------------------------------------------------------

const crosshairTemplate = (d: DataPoint): string => {
  if (mode.value === 'raid') {
    return `<div style="font-size:12px;padding:6px 10px;line-height:1.6">
      Boss kills : <strong>${d.bossKills}</strong>
    </div>`
  }
  return `<div style="font-size:12px;padding:0px;width:fit-content;line-height:1.1;display:grid;grid-template-columns:auto auto;gap:4px;align-items:center">
    <!-- Average Key -->
    <span style="display:flex;align-items:center;gap:4px;padding:0px 10px">
      <span style="display:inline-block;background:var(--ui-primary);width:8px;height:8px;border-radius:50%"></span>
      <span>Average key</span>
    </span>
    <span><strong>+${d.avgKeyLevel}</strong></span>

    <!-- Runs -->
    <span style="display:flex;align-items:center;gap:4px;padding:0px 10px">
      <span style="display:inline-block;background:var(--ui-secondary);width:8px;height:8px;border-radius:50%"></span>
      <span>Runs</span>
    </span>
    <span><strong>+${d.runs}</strong></span>
  </div>`
}

const crosshairColor = (_d: DataPoint, i: number) => {
  if (mode.value === 'raid') return 'var(--ui-primary)'
  
  // i est l'index de la série de données
  // Dans votre template M+ : 0=AreaKey, 1=LineKey, 2=AreaRuns, 3=LineRuns
  return i < 2 ? 'var(--ui-primary)' : 'var(--ui-secondary)'
}

// ---------------------------------------------------------------------------
// Snapshots hebdo
// ---------------------------------------------------------------------------

interface WeeklySnapshot {
  week: string
  highestKey?: number
  timedPercent?: number
  bossProgression?: number
  attendanceRate?: number
}

const weeklySnapshots: WeeklySnapshot[] = [
  { week: 'Sem. 01/04', highestKey: 20, timedPercent: 68, bossProgression: 5, attendanceRate: 78 },
  { week: 'Sem. 08/04', highestKey: 22, timedPercent: 74, bossProgression: 7, attendanceRate: 82 },
  { week: 'Sem. 15/04', highestKey: 22, timedPercent: 80, bossProgression: 7, attendanceRate: 85 },
]
</script>

<template>
  <UCard ref="cardRef" :ui="{ root: 'overflow-visible', body: 'px-0! pt-0! pb-3!' }">
    <!-- Header avec switch -->
    <template #header>
      <div class="flex items-center justify-between w-full">
        <div>
          <p class="text-xs text-muted uppercase mb-1.5">Guild activity</p>
          <p class="text-3xl text-highlighted font-semibold">14 last days</p>
        </div>

        <div class="flex gap-1 p-1 rounded-lg bg-accented">
          <button
            v-for="opt in modeOptions"
            :key="opt.value"
            class="px-3 py-1.5 text-xs rounded-md transition-colors"
            :class="mode === opt.value
              ? 'bg-default text-highlighted shadow-sm font-medium'
              : 'text-muted hover:text-default'"
            @click="mode = opt.value"
          >
            {{ opt.label }}
          </button>
        </div>
      </div>
    </template>

    <!-- Chart — hauteur fixe, le container s'y adapte -->
    <VisXYContainer
      :data="raw"
      :padding="{ top: 40 }"
      class="h-96"
      :width="width"
    >
      <!-- MODE RAID -->
      <template v-if="mode === 'raid'">
        <VisArea
          :x="x"
          :y="yBoss"
          color="var(--ui-primary)"
          :opacity="0.1"
        />
        <VisLine
          :x="x"
          :y="yBoss"
          color="var(--ui-primary)"
          :line-width="2"
        />
      </template>

      <!-- MODE MYTHIC+ : deux lignes séparées avec leurs propres areas -->
      <template v-else>
        <!-- Clé moyenne -->
        <VisArea
          :x="x"
          :y="yKey"
          color="var(--ui-primary)"
          :opacity="0.1"
        />
        <VisLine
          :x="x"
          :y="yKey"
          color="var(--ui-primary)"
          :line-width="2"
        />
        <!-- Runs -->
        <VisArea
          :x="x"
          :y="yRuns"
          color="var(--ui-secondary)"
          :opacity="0.1"
        />
        <VisLine
          :x="x"
          :y="yRuns"
          color="var(--ui-secondary)"
          :line-width="2"
        />
      </template>

      <!-- Axes -->
      <VisAxis
        type="x"
        :x="x"
        :tick-format="xTickFormat"
      />

      <VisCrosshair
        :color="crosshairColor"
        :template="crosshairTemplate"
      />
      <VisTooltip />
    </VisXYContainer>
  </UCard>
</template>

<style scoped>
.unovis-xy-container {
  --vis-crosshair-circle-stroke-color: var(--ui-bg);

  --vis-axis-grid-color: var(--ui-border);
  --vis-axis-tick-color: var(--ui-border);
  --vis-axis-tick-label-color: var(--ui-text-dimmed);

  --vis-tooltip-background-color: var(--ui-bg);
  --vis-tooltip-border-color: var(--ui-border);
  --vis-tooltip-text-color: var(--ui-text-highlighted);
}
</style>