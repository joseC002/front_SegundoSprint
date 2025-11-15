'use client';

import { Suspense } from "react";
import CancelarTrabajoPage from "./CancelarTrabajoPage";

export default function Page() {
  return (
    <Suspense fallback={<div>Cargando…</div>}>
      <CancelarTrabajoPage />
    </Suspense>
  );
}