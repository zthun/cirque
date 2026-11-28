import { Browser, Builder, Capabilities } from "selenium-webdriver";

import { ZCircusSetupBrowser } from "./circus-setup-browser.mjs";

/**
 * Opens a Firefox session through Selenium WebDriver.
 */
export class ZCircusSetupFirefox extends ZCircusSetupBrowser {
  /**
   * Initializes a new instance of this object.
   *
   * @param url -
   *        The URL to open when the session starts.
   */
  public constructor(public readonly url: string) {
    super(url);
  }

  /** {@inheritDoc ZCircusSetupBrowser.builder} */
  public builder(): Promise<Builder> {
    return Promise.resolve(
      new Builder()
        .forBrowser(Browser.FIREFOX)
        .withCapabilities(Capabilities.firefox()),
    );
  }
}
