export class AppConfigService {
  private static instance: AppConfigService | null = null;

  public readonly companyName: string;
  public readonly footer: string;

  private constructor(companyName: string, footer: string) {
    this.companyName = companyName;
    this.footer = footer;
  }

  public static getInstance(
    companyName: string,
    footer: string
  ): AppConfigService {
    if (AppConfigService.instance === null) {
      AppConfigService.instance = new AppConfigService(companyName, footer);
    }
    return AppConfigService.instance;
  }
}
