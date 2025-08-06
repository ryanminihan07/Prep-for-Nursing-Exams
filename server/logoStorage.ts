import fs from 'fs/promises';
import path from 'path';
import { promisify } from 'util';

interface LogoSettings {
  headerLogo?: string;
  socialLogo?: string;
  favicon?: string;
  lastUpdated?: string;
}

// Simple file-based storage for logo settings
const LOGO_SETTINGS_FILE = path.join(process.cwd(), 'logo-settings.json');

export class LogoStorageService {
  private async ensureSettingsFile(): Promise<void> {
    try {
      await fs.access(LOGO_SETTINGS_FILE);
    } catch {
      // File doesn't exist, create it with defaults
      await fs.writeFile(LOGO_SETTINGS_FILE, JSON.stringify({}, null, 2));
    }
  }

  async getLogoSettings(): Promise<LogoSettings> {
    await this.ensureSettingsFile();
    try {
      const data = await fs.readFile(LOGO_SETTINGS_FILE, 'utf-8');
      return JSON.parse(data);
    } catch (error) {
      console.error('Error reading logo settings:', error);
      return {};
    }
  }

  async setHeaderLogo(logoUrl: string): Promise<void> {
    const settings = await this.getLogoSettings();
    settings.headerLogo = logoUrl;
    settings.lastUpdated = new Date().toISOString();
    
    await fs.writeFile(LOGO_SETTINGS_FILE, JSON.stringify(settings, null, 2));
  }

  async removeHeaderLogo(): Promise<void> {
    const settings = await this.getLogoSettings();
    delete settings.headerLogo;
    settings.lastUpdated = new Date().toISOString();
    
    await fs.writeFile(LOGO_SETTINGS_FILE, JSON.stringify(settings, null, 2));
  }

  async setSocialLogo(logoUrl: string): Promise<void> {
    const settings = await this.getLogoSettings();
    settings.socialLogo = logoUrl;
    settings.lastUpdated = new Date().toISOString();
    
    await fs.writeFile(LOGO_SETTINGS_FILE, JSON.stringify(settings, null, 2));
  }

  async setFavicon(faviconUrl: string): Promise<void> {
    const settings = await this.getLogoSettings();
    settings.favicon = faviconUrl;
    settings.lastUpdated = new Date().toISOString();
    
    await fs.writeFile(LOGO_SETTINGS_FILE, JSON.stringify(settings, null, 2));
  }
}

export const logoStorage = new LogoStorageService();