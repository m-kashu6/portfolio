/**
 * microCMS のタイトル（例:「【CSS/JS】スクロール時にぼかし→クリアに切り替わる」）から
 * カテゴリと本文タイトルを取り出す。CMS 側にカテゴリ用のフィールドが無いため、
 * 運用で付けている【】の接頭辞をそのまま分類に使っている。
 */
export type Parsed = {
  /** 表示用のカテゴリ名（CSS / CSS/JS / JS） */
  label: string;
  /** 絞り込み用のキー（CSS / CSS-JS / JS） */
  key: string;
  /** 【】を取り除いたタイトル */
  title: string;
};

export function parseTitle(raw: string): Parsed {
  const matched = raw.match(/^【(.+?)】\s*(.*)$/);
  if (!matched) {
    return { label: "Other", key: "OTHER", title: raw };
  }
  const label = matched[1].trim();
  return {
    label,
    key: label.replace(/[\/・\s]/g, "-").toUpperCase(),
    title: matched[2].trim() || raw,
  };
}

/** 一覧から、出現順にカテゴリと件数を数える */
export function countCategories(titles: string[]) {
  const map = new Map<string, { label: string; key: string; count: number }>();
  for (const raw of titles) {
    const { label, key } = parseTitle(raw);
    const found = map.get(key);
    if (found) {
      found.count += 1;
    } else {
      map.set(key, { label, key, count: 1 });
    }
  }
  return [...map.values()];
}
