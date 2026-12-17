import { profile } from "@/app/data/portfolio";

export default function Usage() {
  return (
    <section className="mt-20">
      <div className="mb-8">
        <h2 className="font-incognito text-4xl mb-3 font-bold tracking-tight">
          Verified Shipped Stack &amp; Tools
        </h2>
        <p className="dark:text-zinc-400 text-zinc-600 max-w-2xl">
          Core frameworks, retrieval engines, and infrastructure tools running in shipped repositories today. Upcoming 2026–2031 stack targets (vLLM, Kubernetes/Terraform, Temporal, Java Spring) are tracked separately on the Blueprint page.
        </p>
      </div>

      <div className="grid md:grid-cols-3 grid-cols-1 gap-6">
        {profile.usageCategories.map((cat) => (
          <div
            key={cat.title}
            className="dark:bg-primary-bg bg-zinc-50 border dark:border-zinc-800 border-zinc-200 rounded-xl p-6"
          >
            <h3 className="text-lg font-semibold dark:text-primary-color text-tertiary-color mb-4">
              {cat.title}
            </h3>
            <ul className="space-y-3">
              {cat.items.map((item) => (
                <li key={item.name}>
                  <div className="text-sm font-semibold dark:text-white text-zinc-900">
                    {item.name}
                  </div>
                  <div className="text-xs dark:text-zinc-400 text-zinc-600 leading-relaxed">
                    {item.detail}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
