
"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { NotificationForm } from './_components/form';
import { notifications as initialNotifications, profiles as mockProfiles } from '@/lib/mock-data';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import type { AppNotification, Profile } from '@/lib/types';
import { User as UserIcon } from 'lucide-react';
import { format } from 'date-fns';

const userColorCache = new Map<string, string>();
const colors = [
  'bg-red-500', 'bg-blue-500', 'bg-green-500', 'bg-yellow-500', 'bg-indigo-500', 'bg-pink-500', 'bg-purple-500'
];

const getUserColor = (userId: string) => {
  if (userColorCache.has(userId)) {
    return userColorCache.get(userId);
  }
  const color = colors[userColorCache.size % colors.length];
  userColorCache.set(userId, color);
  return color;
};

export default function NotificationsAdminPage() {
    const [sentNotifications, setSentNotifications] = useState<AppNotification[]>([...initialNotifications].sort((a,b) => b.createdAt.getTime() - a.createdAt.getTime()));

    const handleNotificationSent = (newNotification: AppNotification) => {
        setSentNotifications(prev => [newNotification, ...prev]);
    }

    const getInitials = (name: string) => {
        const names = name.split(' ');
        return names.length > 1 ? `${names[0][0]}${names[1][0]}` : name.substring(0, 2);
    };

    const typeVariant = {
        general: 'secondary',
        project: 'default',
        parking: 'outline',
        payment: 'destructive',
    } as const;

    const typeText = {
        general: 'General',
        project: 'Proyecto',
        parking: 'Parqueo',
        payment: 'Pago',
    };

    return (
        <div className="grid gap-8 md:grid-cols-2">
            <div className="space-y-4">
                <h1 className="text-3xl font-bold tracking-tight font-headline">Enviar Notificaciones</h1>
                <p className="text-muted-foreground">
                    Crea y envía notificaciones a todos los residentes o a grupos específicos.
                </p>
                <NotificationForm onNotificationSent={handleNotificationSent}/>
            </div>
            <div className="space-y-4">
                 <h2 className="text-2xl font-bold tracking-tight font-headline">Historial de Envíos</h2>
                 <Card>
                    <CardContent className="p-0">
                        <div className="space-y-4 p-6 max-h-[600px] overflow-y-auto">
                           {sentNotifications.length > 0 ? sentNotifications.slice(0, 10).map(notif => {
                                const user = mockProfiles.find(p => p.id === notif.userId);
                                return (
                                <div key={notif.id} className="flex items-start gap-4">
                                     <Avatar className={`h-9 w-9 ${user ? getUserColor(user.id) : 'bg-gray-500'}`}>
                                        <AvatarFallback className="bg-transparent">
                                            <UserIcon className="h-5 w-5 text-white" />
                                        </AvatarFallback>
                                    </Avatar>
                                    <div className="grid gap-1">
                                        <div className="flex items-center gap-2">
                                            <p className="font-semibold">{notif.title}</p>
                                            <p className="text-xs text-muted-foreground">para {user?.fullName || 'Todos'}</p>
                                        </div>
                                        <p className="text-sm text-muted-foreground">{notif.message}</p>
                                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                            <time dateTime={new Date(notif.createdAt).toISOString()}>{format(new Date(notif.createdAt), 'dd/MM/yyyy')}</time>
                                            <Badge variant={typeVariant[notif.type]}>{typeText[notif.type]}</Badge>
                                        </div>
                                    </div>
                                </div>
                            )}) : (
                                <p className="text-center text-muted-foreground py-10">No se han enviado notificaciones.</p>
                            )}
                        </div>
                    </CardContent>
                 </Card>
            </div>
        </div>
    );
}
