import { GeneralDisaster, Subtype, Type } from '@/report/models/disaster.model';
import {
  Flame,
  HandFist,
  LucideIconData,
  Mountain,
  Skull,
  Swords,
  TriangleAlert,
  Waves,
  WheatOff,
} from 'lucide-angular';

function getDisasterIcon(subtype: Subtype): LucideIconData {
  const iconMap: Record<Subtype, LucideIconData> = {
    EARTHQUAKE: Mountain,
    FLOOD: Waves,
    FOREST_FIRE: Flame,
    WAR: Swords,
    GENOCIDE: Skull,
    HUMAN_RIGHTS_VIOLATION: HandFist,
    FAMINE: WheatOff,
  };
  return iconMap[subtype] || TriangleAlert;
}

function getType(type: Type): string {
  switch (type) {
    case 'NATURAL':
      return 'Desastre natural';
    case 'HUMAN':
      return 'Desastre humano';
    default:
      return 'Desastre indeterminado';
  }
}

function getSubtype(subtype: Subtype): string {
  switch (subtype) {
    case 'FLOOD':
      return 'Inundación';
    case 'EARTHQUAKE':
      return 'Terremoto';
    case 'FOREST_FIRE':
      return 'Incendio forestal';
    case 'WAR':
      return 'Guerra';
    case 'GENOCIDE':
      return 'Genocidio';
    case 'HUMAN_RIGHTS_VIOLATION':
      return 'Violación de derechos humanos';
    case 'FAMINE':
      return 'Hambruna';
    default:
      return 'Desastre';
  }
}

export function popup(disaster: GeneralDisaster) {
  return `
    <div class="flex justify-between items-start gap-2 mb-2">
      <h2 class="text-lg font-semibold text-base-content truncate flex-1">
        ${disaster.name || 'Desastre sin nombrar'}
      </h2>

      <div>
        <span class="font-medium text-base-content">${ getSubtype(disaster.subtype) }</span>
        <span class="text-base-content/70"> • ${ getType(disaster.type) }</span>
      </div>

      <p class="text-sm text-base-content/70 line-clamp-2">{{ disaster.description }}</p>
    </div>
`;
}
