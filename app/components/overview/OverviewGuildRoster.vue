<script setup lang="ts">

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

// Classes WoW — couleurs officielles
const WOW_CLASS_COLORS: Record<string, string> = {
  'Death Knight':   '#C41E3A',
  'Demon Hunter':   '#A330C9',
  'Druid':          '#FF7C0A',
  'Evoker':         '#33937F',
  'Hunter':         '#AAD372',
  'Mage':           '#3FC7EB',
  'Monk':           '#00FF98',
  'Paladin':        '#F48CBA',
  'Priest':         '#FFFFFF',
  'Rogue':          '#FFF468',
  'Shaman':         '#0070DD',
  'Warlock':        '#8788EE',
  'Warrior':        '#C69B3A',
}

type Role = 'Tank' | 'Healer' | 'DPS'

interface RosterMember {
  id: number
  name: string
  class: string
  spec: string
  role: Role
  ilvl: number
  attendance: number      // % présence raid (0-100)
  highestKey: number      // meilleure clé M+ de la semaine
  lastSeen: string        // 'il y a X jours' ou 'Aujourd'hui'
  isOfficer: boolean
}

// ---------------------------------------------------------------------------
// Données exemple — remplacer par useFetch / useAsyncData
// ---------------------------------------------------------------------------

const roster: RosterMember[] = [
  { id: 1,  name: 'Zyhariel',   class: 'Evoker',       spec: 'Augmentation', role: 'DPS',    ilvl: 639, attendance: 100, highestKey: 22, lastSeen: "Aujourd'hui",  isOfficer: true  },
  { id: 2,  name: 'Thalindra',  class: 'Paladin',      spec: 'Holy',         role: 'Healer', ilvl: 636, attendance: 95,  highestKey: 20, lastSeen: "Aujourd'hui",  isOfficer: true  },
  { id: 3,  name: 'Vorruk',     class: 'Warrior',      spec: 'Protection',   role: 'Tank',   ilvl: 641, attendance: 100, highestKey: 18, lastSeen: "Aujourd'hui",  isOfficer: true  },
  { id: 4,  name: 'Skarath',    class: 'Death Knight', spec: 'Unholy',       role: 'DPS',    ilvl: 635, attendance: 88,  highestKey: 19, lastSeen: 'Il y a 1 jour', isOfficer: false },
  { id: 5,  name: 'Miravel',    class: 'Druid',        spec: 'Restoration',  role: 'Healer', ilvl: 632, attendance: 82,  highestKey: 17, lastSeen: 'Il y a 2 jours', isOfficer: false },
  { id: 6,  name: 'Xephros',    class: 'Mage',         spec: 'Frost',        role: 'DPS',    ilvl: 637, attendance: 100, highestKey: 21, lastSeen: "Aujourd'hui",  isOfficer: false },
  { id: 7,  name: 'Durothax',   class: 'Demon Hunter', spec: 'Havoc',        role: 'DPS',    ilvl: 633, attendance: 75,  highestKey: 16, lastSeen: 'Il y a 3 jours', isOfficer: false },
  { id: 8,  name: 'Lynnara',    class: 'Hunter',       spec: 'Marksmanship', role: 'DPS',    ilvl: 630, attendance: 62,  highestKey: 15, lastSeen: 'Il y a 5 jours', isOfficer: false },
  { id: 9,  name: 'Korrash',    class: 'Warlock',      spec: 'Affliction',   role: 'DPS',    ilvl: 628, attendance: 45,  highestKey: 12, lastSeen: 'Il y a 8 jours', isOfficer: false },
  { id: 10, name: 'Melvynn',    class: 'Shaman',       spec: 'Restoration',  role: 'Healer', ilvl: 629, attendance: 38,  highestKey: 11, lastSeen: 'Il y a 10 jours', isOfficer: false },
]

// ---------------------------------------------------------------------------
// Colonnes UTable
// ---------------------------------------------------------------------------

const columns = [
  { accessorKey: 'name',        header: 'Joueur',     },
  { accessorKey: 'spec',        header: 'Spec',       },
  { accessorKey: 'role',        header: 'Rôle',       },
  { accessorKey: 'ilvl',        header: 'iLvl',       },
  { accessorKey: 'attendance',  header: 'Présence',   },
  { accessorKey: 'highestKey',  header: 'Best key',   },
  { accessorKey: 'lastSeen',    header: 'Vu',         },
]

// Filtre — tri par attendance desc par défaut
const sorted = computed(() =>
  [...roster].sort((a, b) => b.attendance - a.attendance)
)

const roleIcon: Record<Role, string> = {
  Tank: 'i-lucide-shield',
  Healer: 'i-lucide-heart-pulse',
  DPS: 'i-lucide-sword',
}

const attendanceBadgeColor = (v: number) => {
  if (v >= 80) return 'success'
  if (v >= 60) return 'warning'
  return 'error'
}
</script>

<template>
  <UPageCard
    title="Roster"
    variant="subtle"
    :ui="{ container: 'sm:p-0', title: 'font-semibold text-highlighted px-6 pt-5 pb-0' }"
  >
    <template #description>
      <span class="text-xs text-muted px-6">{{ roster.length }} membres · trié par présence</span>
    </template>

    <UTable
      :data="sorted"
      :columns="columns"
      class="w-full"
    >
      <!-- Joueur -->
      <template #name-cell="{ row }">
        <div class="flex items-center gap-2">
          <UIcon
            v-if="row.original.isOfficer"
            name="i-lucide-star"
            class="size-3 text-warning shrink-0"
          />
          <span
            class="font-medium text-sm"
            :style="{ color: WOW_CLASS_COLORS[row.original.class] }"
          >
            {{ row.original.name }}
          </span>
        </div>
      </template>

      <!-- Spec -->
      <template #spec-cell="{ row }">
        <span class="text-sm text-muted">{{ row.original.spec }}</span>
      </template>

      <!-- Rôle -->
      <template #role-cell="{ row }">
        <div class="flex items-center gap-1.5">
          <UIcon :name="roleIcon[row.original.role]" class="size-3.5 text-muted" />
          <span class="text-sm text-muted">{{ row.original.role }}</span>
        </div>
      </template>

      <!-- iLvl -->
      <template #ilvl-cell="{ row }">
        <span class="text-sm font-semibold text-highlighted">{{ row.original.ilvl }}</span>
      </template>

      <!-- Présence -->
      <template #attendance-cell="{ row }">
        <UBadge
          :color="attendanceBadgeColor(row.original.attendance)"
          variant="subtle"
          class="text-xs tabular-nums"
        >
          {{ row.original.attendance }}%
        </UBadge>
      </template>

      <!-- Best key -->
      <template #highestKey-cell="{ row }">
        <span class="text-sm text-muted">+{{ row.original.highestKey }}</span>
      </template>

      <!-- Vu -->
      <template #lastSeen-cell="{ row }">
        <span class="text-xs text-muted">{{ row.original.lastSeen }}</span>
      </template>
    </UTable>
  </UPageCard>
</template>