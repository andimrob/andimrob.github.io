import { SITE } from "@robertblakey/shared";
import { TopBar } from "./TopBar";

export function NotFound() {
  return (
    <>
      <TopBar />
      <main className="post">
        <h1>No post here</h1>
        <p className="post-dek">
          <a href={SITE.blogPath}>
            <span className="mk">See all writing</span>
          </a>
        </p>
      </main>
    </>
  );
}
