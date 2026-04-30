import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { formatDate } from "@/utils/date";
import type { Patient } from "@/types";

interface Props {
  patients: Patient[];
  isLoading: boolean;
}

const RecentPatientsCard = ({ patients, isLoading }: Props) => (
  <Card>
    <CardHeader className="flex flex-row items-center justify-between pb-3">
      <CardTitle className="text-base">Recent Patients</CardTitle>
      <Link to="/patients">
        <Button variant="ghost" size="sm" className="text-xs">
          View all
        </Button>
      </Link>
    </CardHeader>
    <CardContent className="space-y-3">
      {isLoading
        ? Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-14 w-full" />
          ))
        : patients.map((p) => (
            <div
              key={p.id}
              className="flex items-center justify-between rounded-lg border p-3"
            >
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{p.name}</p>
                <p className="text-xs text-muted-foreground">
                  Admitted {formatDate(p.admittedDate)} · {p.doctor}
                </p>
              </div>
              <Badge variant="outline" className="ml-2 shrink-0 text-xs">
                {p.department}
              </Badge>
            </div>
          ))}
    </CardContent>
  </Card>
);

export default RecentPatientsCard;
