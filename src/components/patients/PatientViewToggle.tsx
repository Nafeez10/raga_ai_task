import { LayoutGrid, List } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { PatientViewMode } from '@/types';

interface Props {
  viewMode: PatientViewMode;
  onChange: (mode: PatientViewMode) => void;
}

const PatientViewToggle = ({ viewMode, onChange }: Props) => (
  <div className="flex items-center gap-1 rounded-lg border p-1">
    <Button
      variant={viewMode === 'grid' ? 'secondary' : 'ghost'}
      size="icon"
      className="h-7 w-7"
      onClick={() => onChange('grid')}
      aria-label="Grid view"
    >
      <LayoutGrid className="h-3.5 w-3.5" />
    </Button>
    <Button
      variant={viewMode === 'list' ? 'secondary' : 'ghost'}
      size="icon"
      className="h-7 w-7"
      onClick={() => onChange('list')}
      aria-label="List view"
    >
      <List className="h-3.5 w-3.5" />
    </Button>
  </div>
);

export default PatientViewToggle;
