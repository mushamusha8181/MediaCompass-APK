(() => {
  const apiUrl = "https://api.github.com/repos/mushamusha8181/MediaCompass-APK/releases/latest";
  const fallbackMessage = "V2時点の情報を表示しています。";

  const setText = (selector, value) => {
    if (!value) return;
    document.querySelectorAll(selector).forEach((element) => {
      element.textContent = value;
    });
  };

  try {
    fetch(apiUrl, { headers: { Accept: "application/vnd.github+json" } })
      .then((response) => {
        if (!response.ok) throw new Error(`GitHub API: ${response.status}`);
        return response.json();
      })
      .then((release) => {
        const asset = release.assets.find((item) => item.name.endsWith(".apk"));
        if (!asset) throw new Error("APK asset not found");

        setText("[data-release-tag]", release.tag_name);
        setText("[data-release-size]", `${(asset.size / 1024 / 1024).toFixed(1)} MiB`);
        setText(
          "[data-release-date]",
          new Intl.DateTimeFormat("ja-JP", {
            year: "numeric",
            month: "long",
            day: "numeric",
            timeZone: "Asia/Tokyo",
          }).format(new Date(release.published_at)),
        );
        setText(
          "[data-release-sha]",
          asset.digest?.replace(/^sha256:/, "") || "リリース情報を参照してください",
        );
        setText("[data-release-status]", "GitHub Releasesの最新情報を表示しています。");

        document.querySelectorAll("[data-download-link]").forEach((link) => {
          link.href = asset.browser_download_url;
        });
      })
      .catch(() => {
        setText("[data-release-status]", fallbackMessage);
      });
  } catch {
    setText("[data-release-status]", fallbackMessage);
  }
})();
