import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { LayoutDashboard, Mail, Users } from 'lucide-react';
import { Briefcase } from 'lucide-react';

const stats = [
    { title: "Total Enquiries", value: "1,250", icon: <Mail className="h-6 w-6 text-muted-foreground" />, change: "+12.5%" },
    { title: "Converted Bookings", value: "320", icon: <Briefcase className="h-6 w-6 text-muted-foreground" />, change: "+8.2%" },
    { title: "Active Users", value: "5,800", icon: <Users className="h-6 w-6 text-muted-foreground" />, change: "+2.1%" },
    { title: "Site Visits", value: "45,920", icon: <LayoutDashboard className="h-6 w-6 text-muted-foreground" />, change: "+21.9%" },
]


export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Welcome, Admin!</CardTitle>
          <CardDescription>
            Here&apos;s a quick overview of your platform&apos;s activity.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p>
            You can manage enquiries, browse the tour catalog, and view analytics from the sidebar navigation.
          </p>
        </CardContent>
      </Card>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
            <Card key={stat.title}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                    {stat.icon}
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{stat.value}</div>
                    <p className="text-xs text-muted-foreground">{stat.change} from last month</p>
                </CardContent>
            </Card>
        ))}
      </div>
      <Card>
          <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>A log of recent actions and events on the platform.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center text-muted-foreground py-8">
              Recent activity will be shown here.
            </div>
          </CardContent>
      </Card>
    </div>
  );
}
