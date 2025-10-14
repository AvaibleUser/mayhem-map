import { Role } from '@shared/models/auth.model';
import { X } from 'lucide-angular';

export interface SidebarItem {
  name: string;
  icon: typeof X;
  path: string;
  roles?: Role[];
}
