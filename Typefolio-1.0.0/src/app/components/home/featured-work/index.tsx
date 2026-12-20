"use client";
import { useState } from "react";
import Image from "next/image";
import { Github, ExternalLink, ChevronDown, Presentation, FileText, Mic2 } from "lucide-react";

const FeaturedWork = () => {
    const [filter, setFilter] = useState("Todos");

    const featureWork = [
        {
            title: "Radar de Expansão AI",
            date: "Dezembro de 2026",
            category: "Challenge",
            description: "Lakehouse ponta a ponta (Bronze, Silver e Gold) no Neon (PostgreSQL serverless) desenvolvido com Spec-Driven Development e IA como parceira de código. O pipeline ingere e cruza dados oficiais do IBGE e do Banco Central (BCB) via Python em modelo Star Schema (5.571 municípios, 250.672 fatos municipais e 4.985 registros macro), automatiza a atualização semanal incremental via n8n e entrega um dashboard executivo em Streamlit com ranking de 338 municípios elegíveis (top 5 liderado por Itajaí-SC) e sinal macroeconômico mensal (Selic, IPCA e Dólar).",
            image: "/images/feature-work/RadarExpansao.jpeg",
            imagePosition: "object-left",
            roles: ["Python", "Pandas", "PostgreSQL", "Neon", "n8n", "Streamlit", "Pytest", "Spec-Driven AI"],
            github_url: "https://github.com/micaellimaj/bussola-radar-expansao-lakehouse-AI",
            deploy_url: "https://busola-radar-academias.streamlit.app/",
            collaborators: [
                {
                    name: "Micael Lima",
                    github_url: "https://github.com/micaellimaj",
                    avatar_url: "https://avatars.githubusercontent.com/u/131397330?v=4"
                },
                {
                    name: "Heitor Graciani",
                    github_url: "https://github.com/heitorgraciani",
                    avatar_url: "https://avatars.githubusercontent.com/u/50665744?v=4"
                },
                {
                    name: "Marlon Vargas",
                    github_url: "https://github.com/Mssvargas",
                    avatar_url: "https://avatars.githubusercontent.com/u/168152902?v=4"
                },
                {
                    name: "Guilherme Sobral",
                    github_url: "https://github.com/Sobral-git",
                    avatar_url: "https://avatars.githubusercontent.com/u/285694882?v=4"
                }
            ]
        },
        {
            title: "Inteligência Legislativa com IA",
            date: "Junho de 2026",
            category: "Challenge",
            description: "Desenvolvimento de pipeline para monitoramento da API da Câmara dos Deputados, utilizando Python para ETL estruturado com persistência relacional no Supabase. Implementada camada de IA (OpenAI) para classificação temática via Embeddings, cálculo de similaridade e geração de resumos executivos. Fluxo orquestrado via n8n com entrega de digest diário e dashboard analítico integrado via Power BI.",
            image: "/images/feature-work/LegoDados.png",
            roles: ["Python", "Pandas", "PostgreSQL", "OpenAI API", "n8n", "Engenharia de Dados", "LLM", "Power BI"],
            github_url: "https://github.com/micaellimaj/Bussola-Publica-Pipeline-de-Inteligencia-Legislativa-com-IA",
            deploy_url: "https://app.powerbi.com/view?r=eyJrIjoiMDQwMjE3NDQtMjExMi00MWExLWFhNTAtNWM3ODAyYzk5M2NlIiwidCI6IjUxZGQ3ZDM4LTYwNzctNDgzNy1hYTE0LWFlNDNmZThiM2ViMCJ9",
            slides_url: "https://gamma.app/docs/SQUAD-LegoDados-s83lzb6w7v4a9kh",
            slides_url2: "https://canva.link/asl0640ohoj05h6",
            collaborators: [
                {
                    name: "Micael Lima",
                    github_url: "https://github.com/micaellimaj",
                    avatar_url: "https://avatars.githubusercontent.com/u/131397330?v=4"
                },
                {
                    name: "Heitor Graciani",
                    github_url: "https://github.com/heitorgraciani",
                    avatar_url: "https://avatars.githubusercontent.com/u/50665744?v=4"
                },
                {
                    name: "Marlon Vargas",
                    github_url: "https://github.com/Mssvargas",
                    avatar_url: "https://avatars.githubusercontent.com/u/168152902?v=4"
                },
                {
                    name: "Guilherme Sobral",
                    github_url: "https://github.com/Sobral-git",
                    avatar_url: "https://avatars.githubusercontent.com/u/285694882?v=4"
                }
            ]
        },
        {
            title: "Climate Brain — IA & Monitoramento",
            date: "Dezembro de 2025",
            category: "Dev",
            description: "Sistema full-stack para monitoramento climático em tempo real. Utiliza NestJS para a API, Go para processamento de alto desempenho, React para interface de usuário e Python com Gemini API para análise preditiva de dados meteorológicos.",
            image: "/images/feature-work/climatebrain.png",
            roles: ["NestJS", "Go", "Python", "Gemini API", "React", "Redis", "pipeline de dados"],
            github_url: "https://github.com/micaellimaj/desafio-gdash-2025-02/tree/main"
        },
        {
            title: "Painel de BI para Instituição Financeira - Banvic",
            date: "Agosto de 2025",
            category: "Power BI",
            description: "Projeto de modernização analítica focado na transição de uma cultura de dados para uma gestão estratégica.",
            image: "/images/feature-work/banvic.png",
            roles: ["DAX", "Power BI", "KPIs", "Data Modeling"],
            github_url: "https://github.com/micaellimaj/Banvic-Data-Analytics",
            doc_url: "https://www.canva.com/design/DAGyVw_Dujw/spEMGroQSQcXudaAa-yJQg/view?utm_content=DAGyVw_Dujw&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h0ca5afcf9e",
            deploy_url: "https://bit.ly/Painel-Banvic"
        },
         {
            title: "Análise de Dados Com SQL - Desempenho Estudantil",
            date: "Julho de 2025",
            category: "Analytics",
            description: "Projeto de análise de dados educacionais utilizando SQL para identificar padrões de desempenho estudantil.",
            image: "/images/feature-work/projetosql.png",
            roles: ["SQL", "AWS", "Data Analysis", "ETL"],
            github_url: "https://github.com/micaellimaj/Analise-de-dados-SQL-Desempenho-estudantil",
            slides_url: "https://desempenho-estudantil-sql.my.canva.site/",
            deploy_url: "https://app.powerbi.com/view?r=eyJrIjoiNjhkMGNlYmQtNmRkMi00MTJhLTliZDMtYTRhZGEzZGNlNWJlIiwidCI6IjUxZGQ3ZDM4LTYwNzctNDgzNy1hYTE0LWFlNDNmZThiM2ViMCJ9"
        },
        {
            title: "Desafio Back-End - Mario Maker API",
            date: "Maio de 2025",
            category: "Dev",
            description: "API RESTful robusta desenvolvida para a gestão de ativos e colaboração em jogos inspirados no universo Mario.",
            image: "/images/feature-work/Mario_poster.png",
            roles: ["Node.js", "Express.js", "PostgreSQL", "API"],
            github_url: "https://github.com/micaellimaj/Desafio-Back-End-Super-Mario-Maker-API",
            slides_url: "https://desempenho-estudantil-sql.my.canva.site/apresenta-o-projeto-mario-maker-api"
        },
        {
            title: "Análise e Predição de Dados - Preços de Imóveis em NY",
            date: "Março de 2025",
            category: "Analytics",
            description: "Projeto end-to-end de ciência de dados focado na análise do mercado imobiliário de Nova York.",
            image: "/images/feature-work/dadosNY.jpeg",
            roles: ["EDA", "Regression", "Data Analysis", "scikit-learn"],
            github_url: "https://github.com/micaellimaj/Modelo_Predicao_De_Precos_Imoveis",
            slides_url: "https://desempenho-estudantil-sql.my.canva.site/apresenta-o-financeira-amarelo-negrito-formas-relat-rio-de-finan-as"
        },
        {
            title: "Caruaru Saúde - Plataforma de Serviços de Saúde",
            date: "Dezembro de 2024",
            category: "Dev",
            description: "Plataforma Full Stack desenvolvida para conectar cidadãos do Agreste pernambucano a serviços médicos. O sistema centraliza o agendamento de consultas e o mapeamento de unidades de saúde, otimizando o acesso à rede pública regional.",
            image: "/images/feature-work/caruaru_saude.jpeg",
            roles: ["Python", "Django", "HTML/CSS", "JavaScript", "API", "Django ORM"],
            github_url: "https://github.com/micaellimaj/Caruaru_Saude",
            slides_url: "https://www.canva.com/design/DAGgWWMl8VQ/s2XDci1KxHqfEGas2QJ2KA/view?utm_content=DAGgWWMl8VQ&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h4112aade7c",
            doc_url: "https://docs.google.com/document/d/1pEw4LYnfh1pbuMeG3k8QeFtqCxvXlz2MEeL4Mtqfztk/edit?tab=t.0",
            deploy_url: "https://www.canva.com/design/DAGggzegzE4/Jk8OixOBUiCpbn08yUgKbw/view?utm_content=DAGggzegzE4&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=hb22456d414",
            collaborators: [
                 {
                    name: "Micael Lima",
                    github_url: "https://github.com/micaellimaj",
                    avatar_url: "https://avatars.githubusercontent.com/u/131397330?v=4"
                },
                {
                    name: "Lucas Vinicios",
                    github_url: "https://github.com/Lucas-pypy",
                    avatar_url: "https://avatars.githubusercontent.com/u/179267458?v=4"
                }
            ]
        },
        {
            title: "Northwind — Integração & BI 360º",
            date: "Julho de 2024",
            category: "Power BI",
            description: "Modernização analítica unificando 14 tabelas de dados via Python/Jupyter e Power BI.",
            image: "/images/feature-work/north.png",
            roles: ["Power BI", "Python", "Jupyter", "ETL"],
            github_url: "https://github.com/micaellimaj/Northwind-Traders",
            doc_url: "https://docs.google.com/document/d/14KwQmesLRATb4_sY0ay5mzLYv6AqGHPqVG4Fnl7aMP4/edit?tab=t.0",
            deploy_url: "https://app.powerbi.com/view?r=eyJrIjoiNjY2ZWJjZWUtMGQ0NC00YTZhLTliOWEtZjFjNzVmMmM1OTg4IiwidCI6IjUxZGQ3ZDM4LTYwNzctNDgzNy1hYTE0LWFlNDNmZThiM2ViMCJ9&pageName=ReportSection685643602175c2c0ef82"
        },
        {
            title: "Market Insights — Gestão de Filiais",
            date: "Indeterminado",
            category: "Power BI",
            description: "Dashboard financeiro interativo para redes de varejo. Inclui análise de receita por cidade via mapas de calor, segmentação avançada de clientes, monitoramento de impostos e performance por linha de produtos com navegação multipáginas.",
            image: "/images/feature-work/filial.png",
            roles: ["Power BI", "DAX", "Financial Analysis", "UX Design"],
            deploy_url: "https://bit.ly/Micael-Lima-Analista-de-dados-Relatorio-supermercados"
        },

    ];

    const filteredProjects = filter === "Todos"
        ? featureWork
        : featureWork.filter(project => project.category === filter);

    return (
        <section>
            <div className="container">
                <div className="border-x border-primary/10">
                    <div className="flex flex-col max-w-3xl mx-auto py-10 px-4 sm:px-7">
                        <div className="flex flex-col xs:flex-row gap-5 items-center justify-between">
                            <p className="text-sm tracking-[2px] text-primary uppercase font-medium">Projetos em Destaque</p>
                            
                            <div className="flex flex-wrap justify-center gap-2">
                                {["Todos", "Dev", "Analytics", "Power BI", "Challenge"].map((type) => {
                                    const isChallenge = type === "Challenge";

                                    return (
                                        <button
                                            key={type}
                                            onClick={() => setFilter(type)}
                                            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all border ${
                                                filter === type
                                                    ? (isChallenge 
                                                        ? "bg-amber-500 text-white border-amber-500 shadow-lg shadow-amber-500/20" 
                                                        : "bg-primary text-primary-foreground border-primary shadow-sm")
                                                    : (isChallenge 
                                                        ? "bg-amber-500/10 text-amber-500 border-amber-500/30 hover:bg-amber-500/20" 
                                                        : "bg-transparent text-muted-foreground border-primary/20 hover:border-primary hover:text-primary")
                                            } ${isChallenge ? "ring-2 ring-amber-500/10 animate-pulse-slow" : ""}`}
                                        >
                                            {isChallenge ? ` ${type}` : type}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 border-t border-primary/10">
                        {filteredProjects.map((value, index) => {
                            const isRightCol = index % 2 === 1;

                            return (
                                <div
                                    key={index}
                                    className={`group flex flex-col gap-3.5 sm:gap-5 p-3.5 sm:p-6 border-b border-primary/10 ${isRightCol ? 'md:border-l' : ''}`}
                                >
                                    <div className="overflow-hidden rounded-xl border border-primary/10 aspect-video relative">
                                        <Image
                                            src={value.image}
                                            alt={value.title}
                                            fill
                                            className={`w-full h-full object-cover ${value.imagePosition || "object-center"} group-hover:scale-105 transition-all duration-500 ease-in-out`}
                                        />
                                        
                                        <div className="absolute top-3 right-3 p-[1px] rounded transition-all duration-300 hover:bg-[linear-gradient(96.09deg,_#9282F8_12.17%,_#F3CA4D_90.71%)] hover:scale-105 shadow-md">
                                            <div className="bg-card/90 backdrop-blur-md px-2.5 py-1 rounded text-[10px] font-bold text-primary border border-primary/10">
                                                {value.date}
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex flex-col gap-2 px-1">
                                        <div className="flex items-start justify-between gap-3">
                                            {/* Título configurado com quebra de linha */}
                                            <h4 className="text-lg font-bold text-foreground leading-snug break-words">
                                                {value.title}
                                            </h4>

                                            <div className="flex items-center gap-3 shrink-0 pt-0.5">
                                                {value.collaborators && value.collaborators.length > 0 && (
                                                    <div className="flex -space-x-2 overflow-hidden" title="Colaboradores do projeto">
                                                        {value.collaborators.map((collab, cIdx) => (
                                                            <a
                                                                key={cIdx}
                                                                href={collab.github_url}
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                                className="inline-block relative w-7 h-7 rounded-full ring-2 ring-background overflow-hidden transition-transform hover:scale-110 hover:z-10"
                                                                title={collab.name}
                                                            >
                                                                <Image
                                                                    src={collab.avatar_url}
                                                                    alt={collab.name}
                                                                    fill
                                                                    className="object-cover"
                                                                />
                                                            </a>
                                                        ))}
                                                    </div>
                                                )}

                                                <div className="flex gap-1 border-l pl-2 border-primary/10">
                                                    {value.github_url && (
                                                        <a href={value.github_url} target="_blank" rel="noopener noreferrer" className="p-1.5 hover:bg-primary/10 rounded-full transition-colors" title="Ver Código">
                                                            <Github size={18} className="text-foreground/80 hover:text-primary transition-colors" />
                                                        </a>
                                                    )}
                                                    {value.slides_url && (
                                                        <a href={value.slides_url} target="_blank" rel="noopener noreferrer" className="p-1.5 hover:bg-primary/10 rounded-full transition-colors" title="Slides Técnicos">
                                                            <Presentation size={18} className="text-amber-500 hover:text-amber-400 transition-colors" />
                                                        </a>
                                                    )}
                                                    {value.slides_url2 && (
                                                        <a href={value.slides_url2} target="_blank" rel="noopener noreferrer" className="p-1.5 hover:bg-primary/10 rounded-full transition-colors" title="Pitch (Apresentação de Negócio)">
                                                            <Mic2 size={18} className="text-emerald-500 hover:text-emerald-400 transition-colors" />
                                                        </a>
                                                    )}
                                                    {value.doc_url && (
                                                        <a href={value.doc_url} target="_blank" rel="noopener noreferrer" className="p-1.5 hover:bg-primary/10 rounded-full transition-colors" title="Documentação">
                                                            <FileText size={18} className="text-blue-500 hover:text-blue-400 transition-colors" />
                                                        </a>
                                                    )}
                                                    {value.deploy_url && (
                                                        <a href={value.deploy_url} target="_blank" rel="noopener noreferrer" className="p-1.5 hover:bg-primary/10 rounded-full transition-colors" title="Visualizar">
                                                            <ExternalLink size={18} className="text-violet-500 hover:text-violet-400 transition-colors" />
                                                        </a>
                                                    )}
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex flex-wrap gap-1.5 my-1">
                                            {value.roles.map((tech, idx) => (
                                                <div
                                                    key={idx}
                                                    className="p-[1px] rounded-md transition-all duration-300 hover:bg-[linear-gradient(96.09deg,_#9282F8_12.17%,_#F3CA4D_90.71%)] hover:scale-[1.05]"
                                                >
                                                    <span className="block px-2 py-0.5 rounded-[5px] text-[10px] font-semibold uppercase tracking-wide bg-card border border-primary/10 text-primary transition-colors">
                                                        {tech}
                                                    </span>
                                                </div>
                                            ))}
                                        </div>

                                        <details className="group/details mt-1">
                                            <summary className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary cursor-pointer list-none hover:opacity-80 transition-opacity">
                                                <span>Ver detalhes do projeto</span>
                                                <ChevronDown size={14} className="group-open/details:rotate-180 transition-transform" />
                                            </summary>
                                            <div className="mt-3 p-4 bg-primary/[0.03] dark:bg-primary/[0.05] border border-primary/10 rounded-lg">
                                                <p className="text-sm text-muted-foreground leading-relaxed">
                                                    {value.description}
                                                </p>
                                            </div>
                                        </details>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FeaturedWork;