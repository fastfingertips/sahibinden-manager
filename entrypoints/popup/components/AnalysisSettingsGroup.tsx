import { useVisualSettings } from '../hooks/useVisualSettings';
import { SettingItem } from './SettingItems';

export const AnalysisSettingsGroup = () => {
  const { isConsistencyCheckEnabled, toggleConsistencyCheck } = useVisualSettings();

  return (
    <div className="p-3.5 rounded-sm bg-white border border-[#dbdbdb] dark:bg-[#1e293b] dark:border-[#334155] shadow-xs">
      <h2 className="text-[11px] font-bold text-[#666] dark:text-[#94a3b8] uppercase tracking-wider mb-2.5">
        Akıllı Analiz & Filtreler
      </h2>
      <div className="space-y-3">
        <SettingItem
          label="Başlık ↔ Açıklama Tutarsızlık Uyarısı"
          description="Başlıkta 'boyasız/hatasız/tramersiz' yazarken açıklama veya şemada boya/değişen/ağır hasar geçiyorsa ilan detayında uyarır."
          checked={isConsistencyCheckEnabled}
          onChange={toggleConsistencyCheck}
          recommended="on"
        />
      </div>
    </div>
  );
};
