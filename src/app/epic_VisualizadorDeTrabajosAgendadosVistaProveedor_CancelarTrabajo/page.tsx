// src/app/epic_VisualizadorDeTrabajosAgendadosVistaProveedor_CancelarTrabajo/page.tsx
"use client";

import React, { Suspense } from "react";
import CancelarTrabajoContent from "./CancelarTrabajoContent";

const CancelarTrabajoPage = () => {
  return (
    <Suspense fallback={<p>Cargando...</p>}>
      <CancelarTrabajoContent />
    </Suspense>
  );
};

export default CancelarTrabajoPage;
