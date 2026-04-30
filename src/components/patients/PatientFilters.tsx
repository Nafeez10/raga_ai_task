import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { DEPARTMENTS } from '@/constants/patients';

interface Props {
  search: string;
  status: string;
  department: string;
  onSearch: (value: string) => void;
  onStatus: (value: string) => void;
  onDepartment: (value: string) => void;
}

const STATUSES = ['All', 'Active', 'Stable', 'Critical', 'Discharged'];

const PatientFilters = ({ search, status, department, onSearch, onStatus, onDepartment }: Props) => (
  <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
    <div className="relative flex-1">
      <Search className="absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
      <Input
        placeholder="Search patients, conditions, doctors…"
        value={search}
        onChange={(e) => onSearch(e.target.value)}
        className="pl-9"
      />
    </div>

    <Select value={status} onValueChange={onStatus}>
      <SelectTrigger className="w-full sm:w-36">
        <SelectValue placeholder="Status" />
      </SelectTrigger>
      <SelectContent>
        {STATUSES.map((statusOption) => (
          <SelectItem key={statusOption} value={statusOption}>
            {statusOption}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>

    <Select value={department} onValueChange={onDepartment}>
      <SelectTrigger className="w-full sm:w-44">
        <SelectValue placeholder="Department" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="All">All Departments</SelectItem>
        {DEPARTMENTS.map((dept) => (
          <SelectItem key={dept} value={dept}>
            {dept}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  </div>
);

export default PatientFilters;
