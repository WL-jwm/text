import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Layers } from 'lucide-react';
import { SectionTitle } from '../UI';
import { AquiferSourceCards } from './crossAnalysisParts/AquiferSourceCards';
import { GeoMineCards } from './crossAnalysisParts/GeoMineCards';
import { FractureSalineCards } from './crossAnalysisParts/FractureSalineCards';
import { KarstZoneCards } from './crossAnalysisParts/KarstZoneCards';

interface _CrossAnalysisProps {
  navigate?: ReturnType<typeof useNavigate>;
}

export function CrossAnalysis() {
  const navigate = useNavigate();

  return (
    <>
{/* ═══════════════════ 多维数据交叉分析 ═══════════════════ */}

<SectionTitle icon={Layers} badge="数据联动">多维数据交叉分析</SectionTitle>

<div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

  <AquiferSourceCards navigate={navigate} />

  <GeoMineCards navigate={navigate} />

  <FractureSalineCards navigate={navigate} />

  <KarstZoneCards navigate={navigate} />

</div>

{/* ═══════════════════ 1990s vs 2024 历史演变 ═══════════════════ */}
    </>
  );
}
