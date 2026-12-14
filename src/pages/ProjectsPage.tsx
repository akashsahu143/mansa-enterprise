import { useState } from 'react';
import { ZoomIn, FileCheck2 } from 'lucide-react';
import { PROJECTS, PROJECT_CATEGORIES } from '../data/projects';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SmartImage } from '../components/SmartImage';
import { LightboxModal, type LightboxItem } from '../components/LightboxModal';

export function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState<string>('All Projects');
  const [lightboxItems, setLightboxItems] = useState<LightboxItem[]>([]);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useDocumentMeta({
    title: 'Projects & Experience – Past Work Orders | Mansa Enterprises',
    description:
      'Explore Mansa Enterprises documented government work orders, GeM contracts, and completion certificates across school furniture, healthcare, agriculture, and rural development.',
  });

  const filtered =
    activeCategory === 'All Projects'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  const openProjectDocs = (project: (typeof PROJECTS)[number], startIdx = 0) => {
    const imgs = [project.image, ...(project.secondaryImages || [])];
    const items: LightboxItem[] = imgs.map((src, idx) => ({
      src,
      title: `${project.title}${imgs.length > 1 ? ` (Document ${idx + 1} of ${imgs.length})` : ''}`,
      subtitle: `${project.department} · ${project.referenceDoc}`,
    }));
    setLightboxItems(items);
    setLightboxIdx(startIdx);
  };

  return (
    <div>
      <section className="bg-[#092D62] text-white py-12 lg:py-16">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Projects & Experience' }]} dark />
          <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight">
            Projects & Proven Supply Experience
          </h1>
          <p className="mt-3 text-base text-white/80 max-w-3xl leading-relaxed">
            Extensive track record in supply, installation, erection, and execution of institutional and government
            contracts across Jharkhand and India. Select any work order or completion certificate below to inspect full
            original scans.
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-[#F4F6F9]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Interactive Category Filter Bar */}
          <div className="flex flex-wrap items-center gap-2 mb-8">
            {PROJECT_CATEGORIES.map((cat) => {
              const active = cat === activeCategory;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-2 rounded-md text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[#092D62] text-white'
                      : 'bg-white text-[#202938] border border-slate-200 hover:border-[#164E91]/50 hover:text-[#164E91]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Work Order & Project Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((proj) => {
              const totalDocs = 1 + (proj.secondaryImages?.length || 0);
              return (
                <article
                  key={proj.id}
                  className="bg-white border border-slate-200 rounded-lg overflow-hidden flex flex-col"
                >
                  <button
                    type="button"
                    onClick={() => openProjectDocs(proj, 0)}
                    aria-label={`Inspect document scan for ${proj.title}`}
                    className="group relative aspect-[4/3] w-full bg-white border-b border-slate-200 p-2 overflow-hidden flex items-center justify-center text-left"
                  >
                    <SmartImage
                      src={proj.image}
                      alt={`${proj.title} — ${proj.referenceDoc}`}
                      className="w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-200"
                    />
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#092D62]/90 text-white text-xs font-semibold">
                      <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                      Inspect {totalDocs > 1 ? `(${totalDocs} pages)` : 'Document'}
                    </span>
                  </button>

                  <div className="p-5 sm:p-6 flex-1 flex flex-col">
                    <p className="text-xs text-[#168B58] font-medium">{proj.category}</p>
                    <h2 className="mt-1 text-lg font-bold text-[#092D62] leading-snug">{proj.title}</h2>
                    <p className="mt-1.5 text-xs font-semibold text-[#164E91]">{proj.department}</p>
                    <p className="mt-3 text-sm text-[#526074] leading-relaxed flex-1">{proj.summary}</p>
                    <div className="mt-4 pt-3.5 border-t border-slate-100 flex items-center justify-between gap-2 text-xs text-[#526074]">
                      <span className="inline-flex items-center gap-1.5 truncate">
                        <FileCheck2 className="w-3.5 h-3.5 text-[#168B58] shrink-0" aria-hidden="true" />
                        <span className="truncate">{proj.referenceDoc}</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => openProjectDocs(proj, 0)}
                        className="font-semibold text-[#164E91] hover:text-[#092D62] whitespace-nowrap shrink-0"
                      >
                        Zoom →
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <LightboxModal
        items={lightboxItems}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onNavigate={setLightboxIdx}
      />
    </div>
  );
}
