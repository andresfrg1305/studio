"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import type { AppNotification } from "@/lib/types";
import { notifications as mockNotifications, profiles as mockProfiles } from "@/lib/mock-data";

export default function ResidentNotificationsPage() {
    const user = mockProfiles.find(p => p.role === 'resident'); // Get a mock resident
    const [userNotifications, setUserNotifications] = useState<AppNotification[]>([]);
    
    // State to force re-render when a notification is marked as read
    const [, setForceRender] = useState(0);

    useEffect(() => {
      if (user) {
        const initialNotifications = mockNotifications.filter(n => n.userId === user.id);
        setUserNotifications(initialNotifications);
      }
    }, [user]);

    if (!user) return null;
    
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

    const handleMarkAsRead = (notificationId: string) => {
        // Simulate marking as read
        const notification = userNotifications.find(n => n.id === notificationId);
        if (notification) {
            notification.read = true;
            setForceRender(Math.random()); // Force re-render
        }
    };
    
    return (
         <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight font-headline">Mis Notificaciones</h1>
                <p className="text-muted-foreground">Mantente al día con todas las comunicaciones importantes de la comunidad.</p>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Bandeja de Entrada</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {userNotifications.length > 0 ? userNotifications.map(notification => (
                            <div key={notification.id} className={`p-4 border rounded-lg ${!notification.read ? 'bg-secondary' : 'bg-background'}`}>
                                <div className="flex justify-between items-start">
                                    <div>
                                        <div className="flex items-center gap-4">
                                            <h3 className="font-semibold">{notification.title}</h3>
                                            <Badge variant={typeVariant[notification.type]}>{typeText[notification.type]}</Badge>
                                        </div>
                                        <p className="text-sm text-muted-foreground mt-1">{notification.message}</p>
                                        <p className="text-xs text-muted-foreground mt-2">{new Date(notification.createdAt).toLocaleString('es-CO', { dateStyle: 'short', timeStyle: 'short' })}</p>
                                    </div>
                                    {!notification.read && (
                                        <Button variant="outline" size="sm" onClick={() => handleMarkAsRead(notification.id)}>Marcar como leída</Button>
                                    )}
                                </div>
                            </div>
                        )) : (
                            <p className="text-center text-muted-foreground py-10">No tienes notificaciones por ahora.</p>
                        )}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
