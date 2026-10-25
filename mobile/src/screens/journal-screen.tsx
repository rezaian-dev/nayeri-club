import { ErrorCard, LoadingList } from "../components/states";
import { api } from "../lib/api";
import { useAsync } from "../lib/use-async";

type ListProps = { onOpen: (slug: string) => void };

export function JournalScreen({ onOpen }: ListProps) {
  const posts = useAsync(() => api.journal(), []);

  return (
    <section className="screen" aria-labelledby="journal-title">
      <header className="stack">
        <p className="eyebrow">ژورنال نیر‌ی</p>
        <h1 id="journal-title">یادداشت‌های زمان</h1>
      </header>

      {posts.loading && <LoadingList />}
      {posts.error && <ErrorCard message={posts.error} onRetry={posts.reload} />}

      {posts.data?.posts.map((post) => (
        <button key={post.slug} type="button" className="glass stack" style={{ textAlign: "start", font: "inherit", color: "inherit", cursor: "pointer" }} onClick={() => onOpen(post.slug)}>
          <span className="eyebrow" style={{ margin: 0 }}>
            {post.category} · {post.reading}
          </span>
          <h2>{post.title}</h2>
          <p className="muted">{post.excerpt}</p>
        </button>
      ))}
    </section>
  );
}

type ArticleProps = { slug: string; onBack: () => void };

export function ArticleScreen({ slug, onBack }: ArticleProps) {
  const post = useAsync(async () => (await api.journalPost(slug)).post, [slug]);

  return (
    <section className="screen">
      <button type="button" className="back" onClick={onBack}>
        بازگشت به ژورنال
      </button>

      {post.loading && <LoadingList rows={1} />}
      {post.error && <ErrorCard message={post.error} onRetry={post.reload} />}

      {post.data && (
        <article className="glass stack article">
          <span className="eyebrow" style={{ margin: 0 }}>
            {post.data.category} · {post.data.reading} · {post.data.date}
          </span>
          <h1>{post.data.title}</h1>
          <div className="article-body">
            {post.data.body.map((paragraph) => (
              <p key={paragraph.slice(0, 40)}>{paragraph}</p>
            ))}
          </div>
        </article>
      )}
    </section>
  );
}
