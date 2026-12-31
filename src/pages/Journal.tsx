import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { BLOG_POSTS } from "../data";
import { BlogPost } from "../types";
import { Search, Calendar, User, Clock, X, ArrowUpRight } from "lucide-react";
import SEOMeta from "../components/SEOMeta";
import { Helmet } from "react-helmet-async";
import residentialImg from "../../assets/residential.avif";

export default function Journal() {
  const { articleId } = useParams<{ articleId?: string }>();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeArticle, setActiveArticle] = useState<BlogPost | null>(null);

  // Read article ID from URL on mount
  useEffect(() => {
    if (articleId) {
      const article = BLOG_POSTS.find(post => post.id === articleId);
      if (article) {
        setActiveArticle(article);
      }
    } else {
      setActiveArticle(null);
    }
  }, [articleId]);

  const categories = ["All", "Home Planning", "Design Process", "Project Planning", "Materials", "Lighting"];

  const filteredPosts = BLOG_POSTS.filter((post) => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          post.summary.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  }).sort((a, b) => {
    // Sort by date descending (newest first)
    return new Date(b.date).getTime() - new Date(a.date).getTime();
  });

  const seoTitle = activeArticle 
    ? `${activeArticle.title} | DEVRA Architects Journal`
    : "Architecture & Interior Design Journal | DEVRA Architects";
  
  const seoDescription = activeArticle
    ? activeArticle.summary
    : "Read expert educational essays and design frameworks by Ar. Rajkumar Devra on planning luxury residences, passive solar cooling, local materials, and circadian lighting in India.";

  const seoKeywords = activeArticle
    ? [
        activeArticle.category.toLowerCase(),
        activeArticle.title.toLowerCase(),
        "devra architects blog",
        "architecture tips india",
        "chandigarh architects",
      ]
    : [
        "architectural journal",
        "indian house planning tips",
        "passive cooling architecture",
        "local stones chandigarh",
        "teak wood door design punjab",
        "circadian home lighting guidelines",
      ];

  // Handle opening article - update URL
  const handleOpenArticle = (post: BlogPost) => {
    setActiveArticle(post);
    navigate(`/journal/${post.id}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Handle closing article - clear URL
  const handleCloseArticle = () => {
    setActiveArticle(null);
    navigate('/journal');
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div id="journal-page" className="bg-stone-50 text-stone-900 min-h-screen pt-28 pb-20">
      <Helmet>
        <title>{seoTitle}</title>
        <meta name="description" content={seoDescription} />
        <meta name="keywords" content={seoKeywords.join(", ")} />
        <link rel="canonical" href={activeArticle ? `https://devra.in/journal/${activeArticle.id}` : "https://devra.in/journal"} />
        
        {/* Open Graph tags */}
        <meta property="og:title" content={seoTitle} />
        <meta property="og:description" content={seoDescription} />
        <meta property="og:type" content={activeArticle ? "article" : "website"} />
        <meta property="og:url" content={activeArticle ? `https://devra.in/journal/${activeArticle.id}` : "https://devra.in/journal"} />
        {activeArticle?.image && <meta property="og:image" content={`https://devra.in${activeArticle.image}`} />}
        
        {/* Twitter Card tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={seoTitle} />
        <meta name="twitter:description" content={seoDescription} />
        {activeArticle?.image && <meta name="twitter:image" content={`https://devra.in${activeArticle.image}`} />}
        
        {/* Article specific meta tags */}
        {activeArticle && (
          <>
            <meta property="article:published_time" content={activeArticle.date} />
            <meta property="article:author" content={activeArticle.author} />
            <meta property="article:section" content={activeArticle.category} />
          </>
        )}
      </Helmet>
      
      <SEOMeta
        title={seoTitle}
        description={seoDescription}
        keywords={seoKeywords}
        path={activeArticle ? `journal/${activeArticle.id}` : "journal"}
      />
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Header section */}
        <div className="border-b border-stone-200 pb-10 mb-12">
          <p className="text-[10px] tracking-[0.3em] uppercase text-stone-500 font-mono font-bold mb-3">
            DEVRA ARCHITECTS // JOURNAL
          </p>
          <h1 className="font-serif text-4xl md:text-5xl text-stone-900 font-medium tracking-tight"
            dangerouslySetInnerHTML={{
              __html: "Architectural Insights <span style=\"font-family:Inter,sans-serif;font-style:normal\">&</span> Guides"
            }}
          />
          <p className="text-stone-600 text-xs md:text-sm mt-3 max-w-2xl font-light leading-relaxed">
            A serious collection of educational essays, planning frameworks, and material curation advice designed to assist premium homeowners on their construction journeys.
          </p>
        </div>

        {/* Search & Category Filter Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12 pb-6 border-b border-stone-200/60">
          {/* Categories */}
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`text-[10px] uppercase tracking-widest font-sans font-semibold py-1 transition-colors cursor-pointer ${
                    isActive ? "text-stone-950 border-b border-stone-900" : "text-stone-400 hover:text-stone-700"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Search bar */}
          <div className="relative w-full md:max-w-xs">
            <input
              type="text"
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-stone-100 border border-stone-200 text-xs py-2.5 pl-9 pr-4 rounded-none focus:outline-none focus:border-stone-400 transition-colors"
            />
            <Search className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-3" />
          </div>
        </div>

        {/* Blog Post Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {filteredPosts.map((post) => (
            <article
              key={post.id}
              onClick={() => handleOpenArticle(post)}
              className="group cursor-pointer bg-stone-100 border border-stone-200 overflow-hidden flex flex-col justify-between hover:border-stone-400 transition-all duration-300"
            >
              {/* Featured Image */}
              {post.image && (
                <div className="relative w-full aspect-[16/9] overflow-hidden">
                  <img 
                    src={post.image} 
                    alt={post.imageAlt || post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
              )}
              
              <div className="p-6 md:p-8 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-[10px] font-mono text-stone-500 uppercase tracking-[0.3em]">
                    <span className="text-stone-700 font-bold">{post.category}</span>
                    <span className="font-bold">{post.date}</span>
                  </div>
                  <h3 className="font-serif text-xl md:text-2xl text-stone-900 font-medium group-hover:text-stone-600 transition-colors leading-tight"
                    dangerouslySetInnerHTML={{
                      __html: post.title.replace(
                        /&/g,
                        '<span style="font-family:Inter,sans-serif;font-style:normal">&</span>'
                      )
                    }}
                  />
                  <p className="text-stone-600 text-xs font-light leading-relaxed">
                    {post.summary}
                  </p>
                </div>

                <div className="flex items-center justify-end pt-6 mt-6 border-t border-stone-200">
                  <span className="flex items-center gap-1 uppercase tracking-widest text-stone-900 font-semibold border-b border-stone-900 pb-0.5 group-hover:text-stone-600 group-hover:border-stone-600 transition-colors text-[10px] font-mono">
                    Read Essay <ArrowUpRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Empty Search Results State */}
        {filteredPosts.length === 0 && (
          <div className="py-24 text-center border border-dashed border-stone-300">
            <p className="text-stone-500 text-xs uppercase tracking-widest">
              No articles match your search parameters.
            </p>
          </div>
        )}

      </div>

      {/* IMMERSIVE MODAL OVERLAY FOR READING FULL ESSAYS */}
      {activeArticle && (
        <div 
          id="journal-modal" 
          className="fixed inset-0 bg-stone-950/60 z-[100] flex items-center justify-center p-4 md:p-6 backdrop-blur-sm overflow-y-auto"
          onClick={handleCloseArticle}
        >
          <div 
            className="bg-stone-50 text-stone-900 w-full max-w-3xl my-8 border border-stone-200 shadow-2xl relative max-h-[90vh] overflow-y-auto rounded-none"
            onClick={(e) => e.stopPropagation()}
          >
            
            {/* Header / close bar */}
            <div className="sticky top-0 bg-stone-50 border-b border-stone-200 py-4 px-6 md:px-8 flex items-center justify-between z-10">
              <span className="font-mono text-[9px] uppercase tracking-widest text-stone-500 font-bold">
                DEVRA JOURNAL // {activeArticle.category}
              </span>
              <button
                id="close-journal-modal"
                onClick={handleCloseArticle}
                className="text-stone-700 hover:text-stone-900 hover:bg-stone-200 p-2 cursor-pointer transition-all rounded-sm flex-shrink-0"
                aria-label="Close article"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Main content body */}
            <div className="p-6 md:p-10 space-y-8">
              
              {/* Meta metrics */}
              <div className="space-y-3">
                <div className="flex items-center gap-4 text-[10px] font-mono text-stone-500 uppercase tracking-widest">
                  <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {activeArticle.date}</span>
                  <span className="flex items-center gap-1"><User className="w-3.5 h-3.5" /> {activeArticle.author}</span>
                  <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {activeArticle.readTime}</span>
                </div>
                <h2 className="font-serif text-3xl md:text-4xl text-stone-900 font-medium tracking-tight leading-tight"
                  dangerouslySetInnerHTML={{
                    __html: activeArticle.title.replace(
                      /&/g,
                      '<span style="font-family:Inter,sans-serif;font-style:normal">&</span>'
                    )
                  }}
                />
              </div>

              {/* Styled text block */}
              <div 
                className="prose prose-stone max-w-none text-stone-800 text-xs md:text-sm leading-relaxed space-y-6 font-light"
                onClick={(e) => {
                  // Handle internal blog links
                  const target = e.target as HTMLElement;
                  if (target.tagName === 'A' && target.getAttribute('href')?.startsWith('/blog/')) {
                    e.preventDefault();
                    const blogId = target.getAttribute('href')?.replace('/blog/', '');
                    const linkedPost = BLOG_POSTS.find(p => p.id === blogId);
                    if (linkedPost) {
                      handleOpenArticle(linkedPost);
                    }
                  }
                }}
              >
                {activeArticle.content.split("\n\n").map((para, idx) => {
                  if (para.startsWith("###")) {
                    return (
                      <h4 key={idx} className="font-serif text-lg md:text-xl text-stone-900 font-medium pt-4 tracking-tight">
                        {para.replace("###", "").trim()}
                      </h4>
                    );
                  }
                  return <p key={idx} dangerouslySetInnerHTML={{ __html: para }} />;
                })}
              </div>

            </div>

          </div>
        </div>
      )}

    </div>
  );
}
