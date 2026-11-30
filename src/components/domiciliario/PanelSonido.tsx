import { BellRing, Smartphone, Volume2, VolumeX } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { AlertaPedidos } from "@/hooks/use-alerta-pedidos";

/** Controles del timbre de pedidos del domiciliario. */
export function PanelSonido({ alerta }: { alerta: AlertaPedidos }) {
  if (!alerta.activado) {
    return (
      <section className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-3xl border-2 border-dashed border-brand-vivid bg-card p-5">
        <div className="flex items-start gap-3">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-brand-lavender text-primary"><BellRing className="size-5" /></span>
          <div>
            <p className="font-semibold text-foreground">Activa el sonido para no perder pedidos</p>
            <p className="mt-1 text-sm text-muted-foreground">Sonará un timbre y vibrará el celular cada vez que te llegue un pedido. Deja esta página abierta mientras trabajas.</p>
          </div>
        </div>
        <Button variant="hero" size="lg" onClick={() => void alerta.activar()}><Volume2 className="mr-2 size-4" />Activar sonido</Button>
      </section>
    );
  }

  if (!alerta.listo) {
    return (
      <section role="alert" className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-gradient-vivid p-5 text-on-brand shadow-brand">
        <div className="flex items-start gap-3">
          <BellRing className="mt-0.5 size-5 shrink-0 animate-bounce" />
          <div>
            <p className="font-semibold">Toca aquí para reactivar el sonido</p>
            <p className="mt-1 text-sm text-on-brand-muted">El navegador pausa el sonido cada vez que se recarga la página.</p>
          </div>
        </div>
        <Button variant="onBrand" onClick={() => void alerta.probar()}>Reactivar sonido</Button>
      </section>
    );
  }

  return (
    <section className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-border bg-card p-4">
      <p className="flex items-center gap-2 text-sm font-semibold text-foreground">
        <span className="flex size-8 items-center justify-center rounded-full bg-brand-lavender text-primary"><Volume2 className="size-4" /></span>
        Sonido de pedidos activo
      </p>
      <div className="flex flex-wrap items-center gap-2">
        {alerta.permisoAvisos === "default" && (
          <Button size="sm" variant="outline" onClick={() => void alerta.pedirAvisos()}><Smartphone className="mr-2 size-4" />Avisarme aunque esté en otra app</Button>
        )}
        {alerta.permisoAvisos === "denied" && (
          <span className="text-xs text-muted-foreground">Los avisos del navegador están bloqueados; actívalos en los ajustes del navegador.</span>
        )}
        <Button size="sm" variant="outline" onClick={() => void alerta.probar()}>Probar sonido</Button>
        <Button size="sm" variant="ghost" onClick={alerta.desactivar}><VolumeX className="mr-2 size-4" />Desactivar</Button>
      </div>
    </section>
  );
}
