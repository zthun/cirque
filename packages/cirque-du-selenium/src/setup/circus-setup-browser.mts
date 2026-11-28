import type { IZCircusDriver, IZCircusSetup } from "@zthun/cirque";
import type { Builder, WebDriver } from "selenium-webdriver";
import { By } from "selenium-webdriver";

import { ZCircusDriver } from "../driver/circus-driver.mjs";

/**
 * Opens a Selenium browser session and owns its lifetime.
 */
export abstract class ZCircusSetupBrowser implements IZCircusSetup<IZCircusDriver> {
  private _acceptInsecureCerts = false;
  private _driver: WebDriver | null = null;

  /**
   * Initializes a new instance of this object.
   *
   * @param url -
   *        The URL the browser navigates to when the session starts.
   */
  public constructor(public readonly url: string) {}

  /**
   * Quits the active WebDriver session. The promise rejects if quitting fails.
   */
  public async destroy(): Promise<void> {
    await this._driver?.quit();
    this._driver = null;
  }

  /**
   * Configures whether a new session accepts untrusted certificates.
   *
   * @param value -
   *        Whether to accept untrusted certificates. Defaults to true when called.
   *
   * @returns
   *        A self reference to this object.
   */
  public acceptInsecureCerts(value = true): this {
    this._acceptInsecureCerts = value;
    return this;
  }

  /**
   * Creates the Selenium builder for the target browser.
   *
   * @returns
   *        The browser-specific builder. The promise rejects if configuration fails.
   */
  public abstract builder(): Promise<Builder>;

  /**
   * Starts a session and navigates to the configured URL. Reuses the
   * existing session on later calls until it is destroyed.
   *
   * @returns
   *        A driver rooted at the current page’s `html` element. The promise
   *        rejects if session creation or navigation fails.
   */
  public async setup(): Promise<IZCircusDriver> {
    if (this._driver == null) {
      const builder = await this.builder();
      const capabilities = builder.getCapabilities();
      const driver = builder
        .withCapabilities(
          capabilities.setAcceptInsecureCerts(this._acceptInsecureCerts),
        )
        .build();
      await driver.get(this.url);
      this._driver = driver;
    }

    const root = this._driver.findElement(By.css("html"));
    return new ZCircusDriver(this._driver, root);
  }
}
