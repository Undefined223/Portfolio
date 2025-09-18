'use client';

import { useEffect, useRef, useState } from 'react';
import { Github, ExternalLink, Star, Forklift } from 'lucide-react';

interface Repository {
    id: number;
    name: string;
    description: string | null;
    html_url: string;
    homepage: string | null;
    language: string | null;
    stargazers_count: number;
    forks_count: number;
    updated_at: string;
}

interface ProjectsSectionProps {
    repositories: Repository[];
}

const ProjectsSection = ({ repositories }: ProjectsSectionProps) => {
    const sectionRef = useRef<HTMLElement | null>(null);
    const [avatars, setAvatars] = useState<{ [repoId: number]: string }>({});

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('animate-fade-in');
                    }
                });
            },
            { threshold: 0.1 }
        );

        const elements = sectionRef.current?.querySelectorAll('.animate-on-scroll');
        elements?.forEach((el) => observer.observe(el));

        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        const fetchAvatars = async () => {
            const avatarMap: { [repoId: number]: string } = {};
            await Promise.all(
                repositories.map(async (repo) => {
                    try {
                        const res = await fetch(
                            `https://raw.githubusercontent.com/Undefined223/${repo.name}/main/README.md`
                        );
                        if (res.ok) {
                            const readme = await res.text();
                            console.log(readme)
                            const match = readme.match(/<!--\s*avatar:\s*(https?:\/\/[^\s]+)\s*-->/i);
                            if (match) {
                                avatarMap[repo.id] = match[1];
                            }
                        }
                    } catch { }
                })
            );
            setAvatars(avatarMap);
        };
        if (repositories.length) fetchAvatars();
    }, [repositories]);

    // Filter and sort repositories - show non-forked repos with most stars first
    const featuredRepos = repositories
        .sort((a, b) => b.stargazers_count - a.stargazers_count)

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    };

    const formatRepoName = (name: string) => {
        return name
            .replace(/-/g, ' ')
            .replace(/(^\w|\s\w)/g, m => m.toUpperCase())
            .replace(/Main$/, '');
    };

    return (
        <section ref={sectionRef} id='projects' className="relative py-24 bg-transparent overflow-hidden">
            <div className="container mx-auto px-6 relative z-10">
                {/* Header */}
                <div className="text-center mb-16 animate-on-scroll">
                    <h2 className="text-5xl md:text-6xl font-bold mb-6">
                        <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-indigo-500 bg-clip-text text-transparent">
                            My Projects
                        </span>
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-500 mx-auto mb-6 rounded-full"></div>
                    <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
                        A selection of projects I&apos;ve worked on, showcasing my skills in full-stack development and modern technologies.
                    </p>

                </div>

                {/* Projects Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {featuredRepos.map((repo, index) => (
                        <div
                            key={repo.id}
                            className="bg-gray-900/30 backdrop-blur-md border border-gray-700 rounded-3xl overflow-hidden group hover:scale-[1.03] hover:shadow-2xl hover:rotate-[1deg] transition-all duration-500 animate-on-scroll"
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >
                            {/* Project Image */}
                            <div className="relative w-full h-36 flex items-center justify-center overflow-hidden rounded-t-3xl">
                                {avatars[repo.id] ? (
                                    <>
                                        <img
                                            src={avatars[repo.id]}
                                            alt={repo.name}
                                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                                    </>
                                ) : (
                                    <div className="flex items-center justify-center w-full h-full bg-gray-800 text-gray-400 font-extrabold text-5xl">
                                        {repo.name.charAt(0).toUpperCase()}
                                    </div>
                                )}
                            </div>

                            {/* Project Header */}
                            <div className="p-6">
                                <h3 className="text-2xl font-extrabold text-white mb-2 group-hover:text-blue-400 transition-colors">
                                    {formatRepoName(repo.name)}
                                </h3>
                                <p className="text-gray-300 text-sm mb-4 line-clamp-3">
                                    {repo.description || 'No description available'}
                                </p>

                                {/* Tech Stack */}
                                {repo.language && (
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        <span className="text-xs font-semibold px-3 py-1 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-md">
                                            {repo.language}
                                        </span>
                                    </div>
                                )}

                                {/* Stats */}
                                <div className="flex items-center gap-4 mb-4 text-sm text-gray-400">
                                    <div className="flex items-center gap-1">
                                        <Star className="w-4 h-4" />
                                        <span>{repo.stargazers_count}</span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <Forklift className="w-4 h-4" />
                                        <span>{repo.forks_count}</span>
                                    </div>
                                    <span>Updated {formatDate(repo.updated_at)}</span>
                                </div>

                                {/* Links */}
                                <div className="flex gap-4 pt-4 border-t border-gray-700">
                                    <a
                                        href={repo.html_url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors"
                                    >
                                        <Github className="w-5 h-5" />
                                        Code
                                    </a>
                                    {repo.homepage && (
                                        <a
                                            href={repo.homepage}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors"
                                        >
                                            <ExternalLink className="w-5 h-5" />
                                            Live Demo
                                        </a>
                                    )}
                                </div>
                            </div>
                        </div>

                    ))}
                </div>

                {/* View More Link */}
                <div className="text-center mt-12 animate-on-scroll">
                    <a
                        href="https://github.com/Undefined223?tab=repositories"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-gray-300 hover:text-white transition-colors group"
                    >
                        View all projects on GitHub
                        <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </a>
                </div>
            </div>

            <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
        }
        .animate-on-scroll {
          transform: translateY(30px);
          transition: all 0.8s ease-out;
        }
        .animate-on-scroll.animate-fade-in {
          opacity: 1;
          transform: translateY(0);
        }
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
        </section>
    );
};

export default ProjectsSection;