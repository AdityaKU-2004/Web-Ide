import React, { useState } from 'react';
import { Package, Check, Download, Trash2, RefreshCw, Search, ExternalLink } from 'lucide-react';
import { useIDEStore } from '../../store/useIDEStore';

export const PackagesPanel: React.FC = () => {
  const { packages, installPackage, uninstallPackage, setRightPanelTab } = useIDEStore();
  const [filterQuery, setFilterQuery] = useState('');
  const [installingName, setInstallingName] = useState<string | null>(null);

  const filteredPackages = packages.filter(
    (p) =>
      p.name.toLowerCase().includes(filterQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(filterQuery.toLowerCase()) ||
      p.category?.toLowerCase().includes(filterQuery.toLowerCase())
  );

  const installedCount = packages.filter((p) => p.installed).length;

  const handleInstall = (pkgName: string) => {
    setInstallingName(pkgName);
    setTimeout(() => {
      installPackage(pkgName);
      setInstallingName(null);
    }, 600);
  };

  return (
    <div className="flex flex-col h-full text-xs p-3 select-none">
      <div className="flex items-center justify-between mb-3">
        <div className="uppercase tracking-wider text-[10px] font-bold text-muted-foreground">
          PyPI Package Manager
        </div>
        <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-mono">
          {installedCount} installed
        </span>
      </div>

      {/* Search Bar */}
      <div className="relative mb-3">
        <Search size={14} className="absolute left-2.5 top-2 text-muted-foreground pointer-events-none" />
        <input
          type="text"
          value={filterQuery}
          onChange={(e) => setFilterQuery(e.target.value)}
          placeholder="Search PyPI packages (e.g. numpy)..."
          className="w-full pl-8 pr-2 py-1.5 bg-white/5 rounded border border-white/10 text-xs focus:outline-none focus:border-sky-500/50"
        />
      </div>

      {/* List of Packages */}
      <div className="flex-1 overflow-y-auto space-y-2 pr-1">
        {filteredPackages.map((pkg) => {
          const isInstalling = installingName === pkg.name;

          return (
            <div
              key={pkg.name}
              className="p-2.5 rounded-lg border border-white/10 bg-white/5 hover:border-sky-500/30 transition-all flex flex-col gap-2"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-1.5 font-bold text-sky-300">
                    <Package size={14} className="text-amber-400" />
                    <span>{pkg.name}</span>
                    <span className="text-[10px] text-muted-foreground font-mono">v{pkg.version}</span>
                  </div>
                  {pkg.size && (
                    <span className="text-[10px] text-muted-foreground font-mono mt-0.5 block">
                      Size: {pkg.size}
                    </span>
                  )}
                </div>

                {/* Actions */}
                {pkg.installed ? (
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => uninstallPackage(pkg.name)}
                      className="p-1 rounded bg-rose-500/20 text-rose-400 hover:bg-rose-500/30 transition-colors"
                      title="Uninstall package"
                    >
                      <Trash2 size={13} />
                    </button>
                    <span className="flex items-center gap-1 text-[10px] px-2 py-1 rounded bg-emerald-500/20 text-emerald-400 font-medium">
                      <Check size={11} />
                      Installed
                    </span>
                  </div>
                ) : (
                  <button
                    onClick={() => handleInstall(pkg.name)}
                    disabled={isInstalling}
                    className="flex items-center gap-1 px-2.5 py-1 rounded bg-sky-600 hover:bg-sky-500 text-white font-medium transition-colors text-[11px]"
                  >
                    {isInstalling ? (
                      <RefreshCw size={12} className="animate-spin" />
                    ) : (
                      <Download size={12} />
                    )}
                    <span>{isInstalling ? 'Installing...' : 'Install'}</span>
                  </button>
                )}
              </div>

              <p className="text-[11px] text-muted-foreground line-clamp-2 leading-relaxed">
                {pkg.description}
              </p>

              <div className="flex items-center justify-between text-[10px] text-muted-foreground border-t border-white/5 pt-1.5">
                <span className="bg-white/10 px-1.5 py-0.5 rounded text-[9px]">
                  {pkg.category || 'General'}
                </span>
                <button
                  onClick={() => setRightPanelTab('packageInfo')}
                  className="text-sky-400 hover:underline flex items-center gap-1"
                >
                  <span>Details</span>
                  <ExternalLink size={10} />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
