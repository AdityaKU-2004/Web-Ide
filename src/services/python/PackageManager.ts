import { PythonPackage } from '../../types';

export class PyodidePackageManager {
  private installedPackages: Set<string> = new Set(['sys', 'os', 'math', 'json', 're', 'datetime', 'random', 'time', 'collections']);

  public isInstalled(packageName: string): boolean {
    return this.installedPackages.has(packageName.toLowerCase());
  }

  public markInstalled(packageName: string): void {
    this.installedPackages.add(packageName.toLowerCase());
  }

  public markUninstalled(packageName: string): void {
    this.installedPackages.delete(packageName.toLowerCase());
  }

  public getInstalledList(): string[] {
    return Array.from(this.installedPackages);
  }

  public filterPopularPackages(query: string, packages: PythonPackage[]): PythonPackage[] {
    if (!query.trim()) return packages;
    const q = query.toLowerCase();
    return packages.filter(
      (pkg) =>
        pkg.name.toLowerCase().includes(q) ||
        pkg.description.toLowerCase().includes(q)
    );
  }
}

export const pyodidePackageManager = new PyodidePackageManager();
