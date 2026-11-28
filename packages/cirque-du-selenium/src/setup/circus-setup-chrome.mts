import { Browser, Builder, Capabilities } from "selenium-webdriver";

import { ZCircusSetupBrowser } from "./circus-setup-browser.mjs";

/**
 * Opens a Chrome session through Selenium WebDriver.
 */
export class ZCircusSetupChrome extends ZCircusSetupBrowser {
  private _headless = false;

  /**
   * Initializes a new instance of this object.
   *
   * @param url -
   *        The URL to open when the session starts.
   */
  public constructor(public readonly url: string) {
    super(url);
  }

  /**
   * Configures whether a new Chrome session runs without a visible window.
   *
   * @param value -
   *        Whether to use headless mode. Defaults to true when called.
   *
   * @returns
   *        This object.
   */
  public headless(value = true): this {
    this._headless = value;
    return this;
  }

  /** {@inheritDoc ZCircusSetupBrowser.builder} */
  public async builder(): Promise<Builder> {
    const builder = new Builder()
      .forBrowser(Browser.CHROME)
      .withCapabilities(Capabilities.chrome());
    // @ts-expect-error This is a selenium-webdriver problem
    const { Options } = await import("selenium-webdriver/chrome");
    const options = new Options();

    if (this._headless) {
      options.addArguments("--headless").addArguments("--no-sandbox");
    }

    return builder.setChromeOptions(options);
  }
}
