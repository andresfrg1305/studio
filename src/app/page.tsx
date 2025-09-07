import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Building, ShieldCheck, Users } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="px-4 lg:px-6 h-16 flex items-center bg-background/80 backdrop-blur-sm sticky top-0 z-50">
        <Link href="#" className="flex items-center justify-center">
          <Building className="h-6 w-6 text-primary" />
          <span className="ml-2 text-xl font-bold font-headline">GestionaPH</span>
        </Link>
        <nav className="ml-auto flex gap-4 sm:gap-6">
          <Link
            href="#features"
            className="text-sm font-medium hover:underline underline-offset-4"
          >
            Características
          </Link>
          <Link
            href="#testimonials"
            className="text-sm font-medium hover:underline underline-offset-4"
          >
            Testimonios
          </Link>
          <Link
            href="#contact"
            className="text-sm font-medium hover:underline underline-offset-4"
          >
            Contacto
          </Link>
          <Button asChild>
            <Link href="/login">Iniciar Sesión</Link>
          </Button>
        </nav>
      </header>

      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-card">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none font-headline">
                    La gestión de tu hogar, simplificada.
                  </h1>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl">
                    GestionaPH es la plataforma todo-en-uno para la administración de propiedades horizontales. Optimiza recursos, mejora la comunicación y vive en comunidad de forma más organizada.
                  </p>
                </div>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                    <Link href="/login">Accede a tu portal</Link>
                  </Button>
                </div>
              </div>
              <Image
                src="https://picsum.photos/600/400"
                data-ai-hint="residential complex"
                width="600"
                height="400"
                alt="Hero"
                className="mx-auto aspect-video overflow-hidden rounded-xl object-cover sm:w-full lg:order-last"
              />
            </div>
          </div>
        </section>

        <section id="features" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">
                  Características Clave
                </div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">
                  Todo lo que necesitas, en un solo lugar
                </h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Desde la gestión de parqueaderos hasta la votación de proyectos comunitarios, nuestra plataforma te ofrece las herramientas para una administración eficiente y transparente.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 mt-12">
              <div className="grid gap-1 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground mb-4">
                  <Users className="h-8 w-8" />
                </div>
                <h3 className="text-lg font-bold font-headline">Gestión de Residentes</h3>
                <p className="text-sm text-muted-foreground">
                  Mantén una base de datos centralizada y actualizada de todos los residentes y sus vehículos.
                </p>
              </div>
              <div className="grid gap-1 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-8 w-8"><path d="M12 2a10 10 0 1 0 10 10H12V2z"/><path d="M12 12a10 10 0 0 0 10-10V2a10 10 0 0 0-10 10z"/></svg>
                </div>
                <h3 className="text-lg font-bold font-headline">Proyectos y Votaciones</h3>
                <p className="text-sm text-muted-foreground">
                  Propón proyectos, adjunta cotizaciones y permite que la comunidad vote de forma democrática y transparente.
                </p>
              </div>
              <div className="grid gap-1 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground mb-4">
                  <ShieldCheck className="h-8 w-8" />
                </div>
                <h3 className="text-lg font-bold font-headline">Parqueaderos y Pagos</h3>
                <p className="text-sm text-muted-foreground">
                  Asigna y gestiona los espacios de parqueo, controla las fechas de rotación y lleva un registro de los pagos.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="testimonials" className="w-full py-12 md:py-24 lg:py-32 bg-card">
          <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
            <div className="space-y-3">
              <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight font-headline">
                Lo que dicen nuestros usuarios
              </h2>
              <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Administradores y residentes felices gracias a una gestión más simple y efectiva.
              </p>
            </div>
            <div className="grid w-full grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
              <Card>
                <CardContent className="p-6">
                  <p className="italic">
                    “GestionaPH ha transformado la forma en que administramos el conjunto. Ahora todo es más rápido y transparente. ¡Mis residentes están encantados!”
                  </p>
                  <div className="mt-4 font-semibold">- Ana María, Administradora</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <p className="italic">
                    “Me encanta poder votar por los proyectos desde mi celular y ver toda la información de mi parqueadero en un solo lugar. ¡Excelente plataforma!”
                  </p>
                  <div className="mt-4 font-semibold">- Carlos R., Residente</div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <footer id="contact" className="bg-primary text-primary-foreground p-6 md:py-12 w-full">
        <div className="container max-w-7xl grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          <div className="grid gap-1">
            <h3 className="font-semibold font-headline">GestionaPH</h3>
            <p className="text-sm text-primary-foreground/80">
              Soluciones integrales para propiedad horizontal.
            </p>
          </div>
          <div className="grid gap-1">
            <h3 className="font-semibold">Contacto</h3>
            <p className="text-sm text-primary-foreground/80">Email: info@gestionaph.com</p>
            <p className="text-sm text-primary-foreground/80">Teléfono: +57 300 123 4567</p>
          </div>
          <div className="grid gap-1">
            <h3 className="font-semibold">Legal</h3>
            <Link href="#" className="text-sm text-primary-foreground/80 hover:underline">Términos y Condiciones</Link>
            <Link href="#" className="text-sm text-primary-foreground/80 hover:underline">Política de Privacidad</Link>
          </div>
          <div className="grid gap-1">
            <h3 className="font-semibold">Redes Sociales</h3>
            <div className="flex gap-4">
              <Link href="#" className="text-sm text-primary-foreground/80 hover:underline">Facebook</Link>
              <Link href="#" className="text-sm text-primary-foreground/80 hover:underline">Instagram</Link>
              <Link href="#" className="text-sm text-primary-foreground/80 hover:underline">LinkedIn</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
