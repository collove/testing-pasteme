import { test, expect } from "@playwright/test";
import { runSteps } from "passmark";
import {snippets} from "../data/mock";
import {API_URL, BASE_URL} from "../constant";


test.describe("View code snippets", () => {
  let snippetUrls: string[] = [];

  test.beforeEach(async ({ request }) => {
    snippetUrls = [];

    for (const snippet of snippets) {
      const response = await request.post(API_URL, {
        data: {
          title: snippet.title,
          body: snippet.body,
          language: snippet.language,
          theme: snippet.theme,
          expires_in: snippet.expiriesIn
        }
      });

      // Treat API as setup, not the thing we're testing
      if (!response.ok()) {
        test.skip(true, "Setup failed: API unavailable");
      }

      const responseBody = await response.json();
      const id = responseBody.id;

      if (!id) {
        test.skip(true, "Setup failed: No ID returned");
      }

      snippetUrls.push(`${BASE_URL}${id}`);
    }
  });

  test("should display all snippets correctly", async ({ page }) => {
    test.setTimeout(150_000);

    for (let i = 0; i < snippets.length; i++) {
      const snippet = snippets[i];
      const url = snippetUrls[i];

      await runSteps({
        page,
        userFlow: `View snippet: ${snippet.title}`,
        steps: [
          { description: `Navigate to ${url}` }
        ],
        assertions: [
          { assertion: snippet.assertion }
        ],
        test,
        expect
      });
    }
  });
});