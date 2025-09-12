
import { GrecophIcon } from '@/components/app/grecoph-icon';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Car, GanttChartSquare, Users, Building, ShieldCheck, MessageCircleHeart, Twitter, Linkedin, Facebook } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import placeholderImages from '@/lib/placeholder-images.json';


export default function LandingPage() {
  const heroImage = placeholderImages.find(p => p.id === 'hero-1');

  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Navbar */}
      <header className="px-4 lg:px-6 h-16 flex items-center bg-background/80 backdrop-blur-sm border-b sticky top-0 z-50">
        <Link href="/" className="flex items-center justify-center">
          <GrecophIcon className="h-6 w-6 text-primary" />
          <span className="ml-2 font-semibold text-lg">Grecoph</span>
        </Link>
        <nav className="ml-auto hidden md:flex gap-4 sm:gap-6 items-center">
          <Link
            href="#features"
            className="text-sm font-medium hover:underline underline-offset-4"
          >
            Características
          </Link>
           <Link
            href="#benefits"
            className="text-sm font-medium hover:underline underline-offset-4"
          >
            Beneficios
          </Link>
           <Link
            href="#testimonials"
            className="text-sm font-medium hover:underline underline-offset-4"
          >
            Testimonios
          </Link>
          <Button asChild variant="default">
            <Link href="/login">Iniciar Sesión</Link>
          </Button>
        </nav>
         <Button asChild variant="outline" className="md:hidden ml-auto">
            <Link href="/login">Iniciar Sesión</Link>
        </Button>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-card">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-[1fr_500px] lg:gap-12 xl:grid-cols-[1fr_600px]">
               <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-4">
                  <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none font-headline">
                    Gestión Inteligente para tu Propiedad Horizontal
                  </h1>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl">
                    Grecoph es la solución todo-en-uno para administrar parqueaderos, gestionar proyectos comunitarios y mantener una comunicación fluida con los residentes.
                  </p>
                </div>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Button asChild size="lg" className="text-lg">
                    <Link href="/login">
                      Acceder al Portal
                    </Link>
                  </Button>
                </div>
              </div>
              {heroImage && 
                <Image 
                    src={heroImage.src}
                    alt={heroImage.alt}
                    data-ai-hint={heroImage.hint}
                    width={600}
                    height={600}
                    className="mx-auto aspect-square overflow-hidden rounded-xl object-cover"
                />
              }
            </div>
          </div>
        </section>
        
        {/* Features Section */}
        <section id="features" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Características Principales</div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Todo lo que necesitas para tu comunidad</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Desde la asignación de un parqueadero hasta la votación de un nuevo proyecto, Grecoph simplifica la administración.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-6 py-12 lg:grid-cols-3 lg:gap-12">
              <Card className="text-center">
                <CardHeader>
                    <Car className="h-10 w-10 text-primary mx-auto mb-4" />
                    <CardTitle className="text-xl font-medium">
                        Gestión de Parqueaderos
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-muted-foreground">Asigna y gestiona espacios de parqueo de forma eficiente. Controla la disponibilidad y los pagos de manera centralizada.</p>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardHeader>
                    <GanttChartSquare className="h-10 w-10 text-primary mx-auto mb-4" />
                    <CardTitle className="text-xl font-medium">
                        Proyectos Comunitarios
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-muted-foreground">Propón, cotiza y vota proyectos para la comunidad. Sigue el progreso de cada iniciativa de forma transparente y democrática.</p>
                </CardContent>
              </Card>
               <Card className="text-center">
                <CardHeader>
                    <Users className="h-10 w-10 text-primary mx-auto mb-4" />
                    <CardTitle className="text-xl font-medium">
                        Comunicación Directa
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-muted-foreground">Envía notificaciones importantes a todos los residentes o a grupos específicos. Mantén a tu comunidad informada y conectada.</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section id="benefits" className="w-full py-12 md:py-24 lg:py-32 bg-card">
            <div className="container px-4 md:px-6">
                <div className="flex flex-col items-center justify-center space-y-4 text-center">
                    <div className="space-y-2">
                        <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Nuestros Beneficios</div>
                        <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">¿Por qué elegir Grecoph?</h2>
                        <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                            Ahorra tiempo, reduce costos y mejora la convivencia en tu propiedad horizontal.
                        </p>
                    </div>
                </div>
                <div className="mx-auto grid max-w-5xl items-center gap-8 py-12 lg:grid-cols-2">
                    <div className="flex items-center gap-4">
                        <Building className="h-12 w-12 text-primary"/>
                        <div>
                            <h3 className="text-lg font-bold">Centralización Total</h3>
                            <p className="text-muted-foreground">Toda la gestión administrativa y de comunicación en un solo lugar, accesible 24/7.</p>
                        </div>
                    </div>
                     <div className="flex items-center gap-4">
                        <ShieldCheck className="h-12 w-12 text-primary"/>
                        <div>
                            <h3 className="text-lg font-bold">Transparencia y Confianza</h3>
                            <p className="text-muted-foreground">Procesos de votación y asignación claros que generan confianza entre los residentes.</p>
                        </div>
                    </div>
                     <div className="flex items-center gap-4">
                        <MessageCircleHeart className="h-12 w-12 text-primary"/>
                        <div>
                            <h3 className="text-lg font-bold">Mejora la Convivencia</h3>
                            <p className="text-muted-foreground">Facilita la comunicación y la toma de decisiones, fortaleciendo el sentido de comunidad.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        {/* Testimonials Section */}
        <section id="testimonials" className="w-full py-12 md:py-24 lg:py-32">
             <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
                <div className="space-y-3">
                    <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight font-headline">Lo que dicen nuestros usuarios</h2>
                    <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                        Administradores y residentes felices que han transformado su comunidad con Grecoph.
                    </p>
                </div>
                <div className="grid w-full grid-cols-1 lg:grid-cols-3 gap-6 pt-8">
                    <Card>
                        <CardContent className="p-6">
                            <p className="text-muted-foreground mb-4">"Desde que usamos Grecoph, la asignación de parqueaderos dejó de ser un dolor de cabeza. Todo es más rápido y transparente."</p>
                            <div className="font-semibold">Carolina Soto</div>
                            <div className="text-xs text-muted-foreground">Administradora, Conjunto El Roble</div>
                        </CardContent>
                    </Card>
                     <Card>
                        <CardContent className="p-6">
                            <p className="text-muted-foreground mb-4">"Poder votar por los proyectos desde mi celular es increíble. Me siento más involucrado en las decisiones de mi comunidad."</p>
                            <div className="font-semibold">Juan Pérez</div>
                            <div className="text-xs text-muted-foreground">Residente, Edificio Almendro</div>
                        </CardContent>
                    </Card>
                     <Card>
                        <CardContent className="p-6">
                            <p className="text-muted-foreground mb-4">"La comunicación ha mejorado un 100%. Ahora todos estamos enterados al instante de lo que pasa en el conjunto."</p>
                            <div className="font-semibold">Ana García</div>
                            <div className="text-xs text-muted-foreground">Miembro del Consejo, Torres del Parque</div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-card border-t py-8">
        <div className="container mx-auto px-6">
            <div className="flex flex-wrap justify-between">
                <div className="w-full md:w-1/3 text-center md:text-left mb-6 md:mb-0">
                    <div className="flex items-center justify-center md:justify-start">
                        <GrecophIcon className="h-8 w-8 text-primary" />
                        <span className="ml-3 text-xl font-semibold">Grecoph</span>
                    </div>
                    <p className="mt-4 text-sm text-muted-foreground">Simplificando la vida en comunidad.</p>
                </div>
                <div className="w-full md:w-1/3 text-center mb-6 md:mb-0">
                    <h5 className="font-bold mb-2">Contacto</h5>
                    <p className="text-sm text-muted-foreground">Bogotá, Colombia</p>
                    <p className="text-sm text-muted-foreground">info@grecoph.com</p>
                    <p className="text-sm text-muted-foreground">(+57) 300-123-4567</p>
                </div>
                <div className="w-full md:w-1/3 text-center md:text-right">
                    <h5 className="font-bold mb-2">Síguenos</h5>
                    <div className="flex justify-center md:justify-end space-x-4">
                        <Link href="#" className="text-muted-foreground hover:text-primary"><Twitter/></Link>
                        <Link href="#" className="text-muted-foreground hover:text-primary"><Facebook/></Link>
                        <Link href="#" className="text-muted-foreground hover:text-primary"><Linkedin/></Link>
                    </div>
                </div>
            </div>
            <div className="border-t border-border mt-8 pt-6 flex flex-col sm:flex-row justify-between items-center">
                <p className="text-xs text-muted-foreground">&copy; 2024 Grecoph. Todos los derechos reservados.</p>
                <nav className="flex gap-4 sm:gap-6 mt-4 sm:mt-0">
                    <Link href="#" className="text-xs hover:underline underline-offset-4">Términos de Servicio</Link>
                    <Link href="#" className="text-xs hover:underline underline-offset-4">Política de Privacidad</Link>
                </nav>
            </div>
        </div>
      </footer>
    </div>
  );
}

    