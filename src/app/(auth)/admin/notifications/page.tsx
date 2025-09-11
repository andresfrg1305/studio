
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { NotificationForm } from './_components/form';
import { notifications as sentNotifications, profiles } from '@/lib/mock-data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';

export default function NotificationsAdminPage() {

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
                <NotificationForm />
            </div>
            <div className="space-y-4">
                 <h2 className="text-2xl font-bold tracking-tight font-headline">Historial de Envíos</h2>
                 <Card>
                    <CardContent className="p-0">
                        <div className="space-y-4 p-6 max-h-[600px] overflow-y-auto">
                           {sentNotifications.slice(0, 10).map(notif => {
                                const user = profiles.find(p => p.id === notif.userId);
                                if (!user) return null;
                                return (
                                <div key={notif.id} className="flex items-start gap-4">
                                     <Avatar className="h-9 w-9">
                                        <AvatarImage src={`https://avatar.vercel.sh/${user.email}.png`} alt={user.fullName} />
                                        <AvatarFallback>{getInitials(user.fullName)}</AvatarFallback>
                                    </Avatar>
                                    <div className="grid gap-1">
                                        <div className="flex items-center gap-2">
                                            <p className="font-semibold">{notif.title}</p>
                                            <p className="text-xs text-muted-foreground">para {user.fullName}</p>
                                        </div>
                                        <p className="text-sm text-muted-foreground">{notif.message}</p>
                                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                            <time dateTime={notif.createdAt.toISOString()}>{notif.createdAt.toLocaleDateString()}</time>
                                            <Badge variant={typeVariant[notif.type]}>{typeText[notif.type]}</Badge>
                                        </div>
                                    </div>
                                </div>
                                )
                           })}
                        </div>
                    </CardContent>
                 </Card>
            </div>
        </div>
    );
}
