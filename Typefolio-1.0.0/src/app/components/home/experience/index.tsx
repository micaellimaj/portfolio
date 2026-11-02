"use client";
import { useState } from "react";
import Image from "next/image";
import { Github, FileText, Globe, ChevronDown, Rocket, Target, Wrench, Award, PlayCircle } from "lucide-react";

interface ProjectLink {
    label: string;
    url: string;
    icon: React.ReactNode;
}

interface ExperienceItem {
    id: string;
    role: string;
    company: string;
    startYear: string;
    endYear: string;
    location: string;
    icon: string;
    roles: string[];
    projectLinks?: ProjectLink[];
    shortSummary: string;
    fullDetails: {
        situacao: string;
        tarefa: string;
        acoes: string[];
        resultados: string;
    };
}

const Experience = () => {
    const [expandedId, setExpandedId] = useState<string | null>(null);

    const experienceData: ExperienceItem[] = [
        /* 
        {
            id: "portal-stricto",
            role: "Engenheiro de Software - Autônomo",
            company: "Portal Stricto",
            startYear: "Junho de 2026",
            endYear: "Em Andamento",
            location: "Caruaru, PE (Remoto)",
            icon: "/images/experience/portalstricto.svg", 
            roles: ["Desenvolvimento Backend", "Web Scraping", "Pipelines de ETL", "Arquitetura de Dados", "MVP"],
            shortSummary: "Responsável pela arquitetura do backend e desenvolvimento de pipelines de web scraping e ETL para agregação e tratamento de dados públicos. Implementação de API assíncrona com Python (FastAPI) estruturada para futuras integrações com IA.",
            fullDetails: {
                situacao: "Desenvolvimento do MVP de uma plataforma centralizada para agregação, estruturação e processamento automatizado de dados públicos.",
                tarefa: "Responsável pelo desenho da arquitetura técnica do ecossistema, modelagem do banco de dados e engenharia de dados para coleta automatizada de informações.",
                acoes: [
                    "Desenvolvimento Backend: Construção de uma API assíncrona, leve e de alto desempenho utilizando Python com o framework FastAPI.",
                    "Engenharia de Dados (ETL): Criação de pipelines automatizados de web scraping para extração, limpeza (Pandas) e padronização de dados brutos vindos de múltiplas fontes.",
                    "Modelagem de Dados: Estruturação e gerenciamento da base de dados relacional utilizando PostgreSQL e SQLModel.",
                    "Arquitetura Escalável: Planejamento técnico focado em extensibilidade, deixando o ecossistema pronto para receber futuras integrações com modelos de Inteligência Artificial e sistemas de automação."
                ],
                resultados: "Infraestrutura inicial do MVP e pipelines de ingestão de dados consolidados com sucesso."
            }
        },
        */
        {
            id: "marketplace-equipistas",
            role: "Desenvolvedor Full Stack - Voluntário",
            company: "Marketplace Entre Equipistas",
            startYear: "Maio de 2026",
            endYear: "Setembro de 2026",
            location: "Caruaru, PE (Remoto)",
            icon: "/images/experience/equipistas.svg", 
            roles: [
                "Desenvolvimento Full Stack", 
                "Clean Architecture & SOLID", 
                "React 19 & Next.js 16 (App Router)", 
                "Node.js, Express 5 & TypeScript 6", 
                "Prisma ORM 6 & PostgreSQL (Supabase)",
                "Dashboards & Analytics (Recharts)"
            ],
            shortSummary: "Engenharia ponta a ponta de um marketplace privado e regionalizado para uma comunidade em Caruaru. Arquitetura robusta em Node.js (Express 5/Clean Architecture), integrada a uma interface reativa em Next.js 16 com suporte a 4 perfis de acesso, dashboards gráficos com Recharts, tratamento de imagens com Sharp, suporte a temas (Light/Dark Mode) e validação estrita via Zod.",
            projectLinks: [
                { label: "Apresentação", url: "https://market-place-entre-equipistas-visua.vercel.app/", icon: <Globe size={12} /> },
            ],
            fullDetails: {
                situacao: "Necessidade de um ecossistema digital exclusivo, seguro e intuitivo para a comunidade de equipistas gerenciar, anunciar, comprar, avaliar e comercializar produtos, contando com divisão regional por setores geográficos e painéis de controle restritos por perfil (Visitante, Equipista comprador/vendedor, Representante regional e Administrador global).",
                tarefa: "Responsável pela engenharia full stack ponta a ponta: arquitetura técnica do backend RESTful, modelagem avançada do banco de dados relacional, dashboards gráficos de vendas e presença regional, otimização de mídias em memória, interface web responsiva com personalização visual (Light/Dark Mode) e integração desacoplada dos serviços.",
                acoes: [
                    "Arquitetura Backend & SOLID: Construção de uma API RESTful modular em Express 5 e TypeScript 6 com Clean Architecture e Use Cases, isolando os domínios de Auth, Users, Products, Favorites, Ratings, PurchasedProducts, SoldProducts, Addresses, Sectors, Representatives e Admin.",
                    "Persistência & Mídia em Memória: Modelagem relacional no PostgreSQL via Prisma ORM 6 (Supabase) com Migrations, autenticação BcryptJS e pipeline de upload com interceptação/compressão de buffers de imagem via Sharp antes do salvamento no Supabase Storage.",
                    "Dashboards Analíticos & Formulários: Construção de painéis com gráficos interativos em Recharts para métricas financeiras, volume de vendas e reputação, além de validação estrita de esquemas e DTOs via React Hook Form + Zod.",
                    "Segurança & Controle Hierárquico: Autenticação baseada em JWT, middlewares globais de proteção (ensureAuthenticated.ts), WebSockets (ws) e painéis administrativos para moderação global de usuários e supervisão regional de membros por representantes.",
                    "Interface Web & Suporte a Temas: Front-end reativo construído com React 19 e Next.js 16 (App Router), estilizado com Tailwind CSS 4, Radix UI, componentes Shadcn UI, corte interativo de foto de perfil/capa (react-easy-crop) e alternância de temas (Light/Dark Mode via next-themes).",
                    "Camada HTTP & Estado Global: Centralização das requisições REST em uma camada de Services desacoplada com Axios, feedback em tempo real com Sonner/Toasts, gerenciamento de sessão via AuthContext e tipagem estática de ponta a ponta em TypeScript."
                ],
                resultados: "Plataforma e-commerce completa, altamente performática e resiliente entregue com sucesso, cobrindo todo o ciclo de vida da negociação, reputação e moderação com alto padrão de segurança, manutenibilidade e escalabilidade."
            }
        },
        {
            id: "cr-cursos",
            role: "Desenvolvedor Mobile / Full Stack (Voluntário)",
            company: "CR Cursos",
            startYear: "Maio de 2025",
            endYear: "Julho de 2026",
            location: "Toritama, PE (Remoto)",
            icon: "/images/experience/crcursos.svg",
            roles: [
                "React Native & Expo",
                "Node.js & Express.js",
                "TypeScript & Clean Architecture",
                "Firebase Realtime & Auth",
                "Docker & Swagger UI",
                "QA: Jest & Supertest"
            ],
            shortSummary: "Engenharia Full Stack e Mobile de um ecossistema educacional completo para centralizar cursos, turmas, chamadas, comunicados e materiais acadêmicos sob controle de acesso por funções (RBAC: Aluno, Professor e ADM). API em Node.js com Clean Architecture e suite robusta de testes automatizados (Jest/Supertest), integrada a um aplicativo Android responsivo em React Native.",
            projectLinks: [
                { label: "Apresentação", url: "https://crcursos-app-apresentacao.netlify.app/", icon: <Globe size={12} /> },
            ],
            fullDetails: {
                situacao: "Atuação em regime de projeto pontual para a instituição profissionalizante CR Cursos em Toritama - PE, que buscava modernizar a comunicação pedagógica, centralizar conteúdos acadêmicos e gerenciar o fluxo diário de turmas, frequências e notas através de um aplicativo móvel Android exclusivo.",
                tarefa: "Responsável pelo desenvolvimento Full Stack ponta a ponta: levantamento de requisitos, desenho da arquitetura técnica desacoplada, implementação da API RESTful no back-end, desenvolvimento do aplicativo mobile multiperfil em React Native e estruturação de uma cultura rigorosa de garantia de qualidade (QA).",
                acoes: [
                    "Back-end Modular & Domínios (DDD): Construção de uma API RESTful em Node.js e Express.js estruturada em Clean Architecture com suporte a 13 domínios independentes (Alunos, Professores, Cursos, Disciplinas, Turmas, Classes, Notas, Atividades, Frequência, Conteúdo, Privado, Comunicados e Autenticação).",
                    "Ecossistema Cloud & Firebase: Integração com Firebase Realtime Database e Firestore para sincronização de dados em tempo real, Firebase Auth para gerenciamento de credenciais e Firebase Storage para armazenamento seguro de materiais didáticos e certificados.",
                    "Garantia de Qualidade & Testes (QA): Implementação de uma suíte completa de testes unitários e de integração utilizando Jest e Supertest para validar fluxos de negócio críticos, regras acadêmicas e prevenir regressões durante a evolução do sistema.",
                    "DevOps, Conteinerização & OpenAPI: Conteinerização do ambiente de desenvolvimento back-end com Docker e Docker Compose, além de especificação e documentação interativa de todos os endpoints via Swagger UI (OpenAPI).",
                    "Front-end Mobile & RBAC: Desenvolvimento do aplicativo mobile em React Native com Expo e TypeScript rigoroso, utilizando React Navigation para roteamento por perfil e Context API para gerenciamento de estado global e validações em tempo real."
                ],
                resultados: "Entrega de uma plataforma mobile educacional estável, segura e de alta confiabilidade. A suíte de testes automatizados reduziu drasticamente o tempo de depuração e aumentou a segurança em implementações, resultando em uma arquitetura resiliente preparada para a expansão escolar da instituição."
            }
        },
        {
            id: "siapesq",
            role: "Desenvolvedor Full Stack (Estágio)",
            company: "SIAPESQ",
            startYear: "Maio de 2025",
            endYear: "Dezembro de 2025",
            location: "Rio Grande, RS (Remoto)",
            icon: "/images/experience/siapesq.svg",
            roles: [
                "NestJS & Express.js",
                "TypeScript & DDD",
                "Prisma ORM & PostgreSQL",
                "React & Type Safety",
                "WebSockets & Chat",
                "Docker & CI/CD (Render)"
            ],
            shortSummary: "Engenharia Full Stack no desenvolvimento de um Marketplace B2C/B2B de pescados e evolução da plataforma ambiental SIAPESQ. Construção de duas arquiteturas de back-end em TypeScript (Express e NestJS) com DDD e RBAC, modelagem no PostgreSQL (+20 entidades), comunicação via WebSockets, integração de fluxos críticos de segurança e criação do Painel Administrativo em React.",
            fullDetails: {
                situacao: "Desenvolvimento de um Marketplace Digital B2C/B2B voltado para a comercialização e logística de pescados com separação estrita de permissões (Compradores, Vendedores e Administradores), aliado à atuação paralela no sistema principal da SIAPESQ para implementação de módulos de segurança e otimização da experiência do usuário.",
                tarefa: "Atuação como Desenvolvedor Full Stack responsável pela estruturação técnica do ecossistema sob os princípios de Clean Architecture e Domain-Driven Design (DDD), garantindo o desacoplamento total entre as regras de negócio e a camada de infraestrutura para alta escalabilidade e manutenibilidade.",
                acoes: [
                    "Back-end Dual & Arquitetura Modular: Engenharia de duas versões completas do back-end em TypeScript — uma utilizando Express.js e outra com NestJS —, aplicando injeção de dependência, módulos desacoplados e controle de acesso baseado em funções (RBAC).",
                    "Modelagem de Dados & Funcionalidades: Modelagem relacional no PostgreSQL com Prisma ORM abrangendo mais de 20 modelos e enums relacionais. Implementação de módulos para Gestão de Produtos com aprovação, Pedidos, Cupons de Desconto, Central de Suporte (Tickets) e Chat em tempo real via WebSockets.",
                    "Segurança & Módulos SIAPESQ: Implementação de rotas e fluxos críticos de segurança na aplicação SIAPESQ, incluindo envio de e-mails transacionais para confirmação de cadastro e redefinição de senha com tokens de segurança.",
                    "Painel Administrativo & DevOps: Desenvolvimento do Painel Administrativo SPA em React com forte tipagem estática (Type Safety), além de configuração de ambientes de desenvolvimento e deploy automatizado com Docker, NeonDB (PostgreSQL Serverless) e Render via metodologias ágeis (Sprints no Git)."
                ],
                resultados: "Entrega bem-sucedida de um ecossistema e-commerce robusto e escalável, com duas arquiteturas de back-end extremamente organizadas e um Painel Administrativo totalmente operacional. A padronização por domínios elevou a manutenibilidade do código e fortaleceu a segurança do sistema."
            }
        },
       {
            id: "cesar",
            role: "Tutor de Tecnologia",
            company: "CESAR School",
            startYear: "Abril de 2025",
            endYear: "Setembro de 2025",
            location: "Santa Cruz do Capibaribe, PE (No local)",
            icon: "/images/experience/cesar.svg",
            roles: [
                "HTML5 & CSS3",
                "JavaScript (ES6+)",
                "Python & Lógica",
                "Git & GitHub",
                "Metodologias Ágeis",
                "Pair Programming"
            ],
            shortSummary: "Instrução técnica e mediação pedagógica no programa Florescendo Talentos (CESAR School). Facilitação de trilhas formativas em Desenvolvimento Web e Python, aplicação de dinâmicas de Pair Programming com travas de qualidade (>70%), estímulo ao versionamento com Git/GitHub e elaboração de relatórios diários de governança de aprendizagem.",
            fullDetails: {
                situacao: "Atuação no programa Florescendo Talentos (CESAR School), iniciativa voltada ao ensino e capacitação técnica em Desenvolvimento Web, Lógica de Programação e ferramentas de desenvolvimento de software para estudantes do Ensino Médio.",
                tarefa: "Responsável pelo acompanhamento técnico e mediação pedagógica no laboratório, orientando a resolução de problemas de código, conduzindo revisões de lógica e garantindo a aplicação prática dos conteúdos das trilhas de aprendizagem.",
                acoes: [
                    "Trilhas Formativas & Lógica: Orientação presencial e suporte nas trilhas de Desenvolvimento Web (HTML5, CSS3, JavaScript) e Lógica Computacional em Python, promovendo boas práticas de programação e estrutura sintática.",
                    "Aprendizado Colaborativo (Pair Programming): Implementação da dinâmica obrigatória de trabalho em duplas com critério de qualidade: exigência de taxa de acerto superior a 70% nos exercícios de fixação para liberação de mini-projetos práticos aplicados.",
                    "Versionamento & Metodologias: Estímulo à adoção de práticas de versionamento de código com Git/GitHub e conceitos de metodologias ágeis no desenvolvimento dos projetos práticos em sala.",
                    "Governança & Diário do Tutor: Preenchimento diário do 'Diário do Tutor', registrando métricas de desempenho técnico da turma, impedimentos de infraestrutura e pareceres de progresso pedagógico para a coordenação do CESAR School."
                ],
                resultados: "Capacitação técnica e consolidação de competências digitais em desenvolvimento web e lógica de programação para estudantes do Ensino Médio, fortalecendo a transição da teoria para a prática por meio de projetos entregues."
            }
        },
        {
            id: "freelance-web",
            role: "Desenvolvedor Web (Freelance)",
            company: "Projetos Diversos (Dinha Kids & Fundação Macedo)",
            startYear: "Outubro de 2023",
            endYear: "Abril de 2024",
            location: "Caruaru, PE (Remoto)",
            icon: "/images/experience/frelar.svg",
            roles: [
                "Java & Spring Boot",
                "MySQL & Modelagem SQL",
                "Power BI & Dashboards",
                "Thymeleaf & HTML/CSS/JS",
                "Git & GitHub Flow",
                "Gestão Ágil (Trello)"
            ],
            shortSummary: "Desenvolvimento de um sistema de gestão industrial (ERP/BI) em Java com Spring Boot, MySQL e dashboards no Power BI para a fábrica Dinha Kids, acompanhado do desenvolvimento do site institucional responsivo de 11 páginas com interatividade em JavaScript e versionamento colaborativo via GitHub para a ONG Fundação Macedo.",
            projectLinks: [
                { label: "Dinha Kids - Git", url: "https://github.com/micaellimaj/Sistema_Dinha_Kids", icon: <Github size={12} /> },
                { label: "Dinha Kids - Doc", url: "https://docs.google.com/document/d/1Euuo8tCh54hrV0XyW2pHWVBSirZnhpLjRUxGRz9b5sI/edit?tab=t.0", icon: <FileText size={12} /> },
                { label: "Dinha Kids - Apresentação", url: "https://www.canva.com/design/DAGghIXAI9w/AellKNqh-d12lPLR3W48EA/view", icon: <PlayCircle size={12} /> },
                { label: "Fundação Macedo - Git", url: "https://github.com/micaellimaj/Site_Fundacao_Macedo", icon: <Github size={12} /> },
                { label: "Fundação Macedo - Live Site", url: "https://fundacaomacedo.netlify.app/", icon: <Globe size={12} /> }
            ],
            fullDetails: {
                situacao: "Planejamento e execução de dois projetos de desenvolvimento de software de ponta a ponta em segmentos distintos: um sistema de gestão de estoque e vendas para a indústria têxtil infantil (Dinha Kids) e um portal institucional responsivo para arrecadação e divulgação de ações sociais da ONG Fundação Macedo.",
                tarefa: "Responsável pelo levantamento de requisitos junto aos stakeholders, modelagem de banco de dados relacional, desenvolvimento de APIs RESTful em Java, integração de templates front-end dinâmicos, construção de dashboards analíticos de negócios e gestão colaborativa em repositórios remotos.",
                acoes: [
                    "Projeto Dinha Kids (Java/Spring Boot & BI): Arquitetura backend em Java com Spring Boot utilizando o padrão MVC (Controllers, Services, Repositories, Models e DTOs) integrado ao MySQL no servidor Tomcat. Criação de rotas para estoque de matérias-primas e produtos, integração front-end com Thymeleaf, HTML5, CSS3 e JavaScript, e desenvolvimento de dashboards analíticos interativos no Power BI conectados diretamente ao MySQL.",
                    "Projeto Fundação Macedo (Portal Institucional): Desenvolvimento do site responsivo da ONG composto por 11 páginas estruturadas (Quem Somos, Projetos, Causas, Galeria, Doações e Contatos) em HTML5, CSS3 e JavaScript puro para manipulação de galerias dinâmicas e formulários de contato.",
                    "Gestão de Projetos & Versionamento: Colaboração em equipe remota via Git/GitHub aplicando estratégias de Feature Branching e Code Reviews, associado ao acompanhamento visual do backlog e prazos de entregas no Trello."
                ],
                resultados: "Entrega de soluções digitais completas e funcionais. O projeto da Dinha Kids proporcionou um pipeline analítico de controle de estoque e vendas para a tomada de decisão industrial, enquanto o portal da Fundação Macedo expandiu a presença digital e a captação de recursos da ONG."
            }
        }
    ];

    const toggleExpand = (id: string) => {
        setExpandedId(expandedId === id ? null : id);
    };

    return (
        <section className="pb-16">
            <div className="container">
                <div className="border-x border-primary/10">
                    <div className="max-w-3xl mx-auto py-10 px-4 sm:px-7">
                        <p className="text-sm tracking-[2px] text-primary uppercase font-medium">Experiência Profissional</p>
                    </div>
                    
                    <div className="border-t border-primary/10">
                        <div className="max-w-3xl mx-auto px-4 sm:px-7 py-6">
                            {experienceData.map((item) => (
                                <div key={item.id} className="group border-b border-primary/10 last:border-0 py-8 first:pt-4">
                                    <div className="flex flex-col gap-4">
                                        
                                        {/* Header: Cargo e Data */}
                                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                                            <div className="flex items-start gap-4">
                                                <div className="w-10 h-10 rounded-xl bg-white dark:bg-zinc-800 flex items-center justify-center border border-zinc-200 dark:border-zinc-700 shrink-0 group-hover:scale-105 transition-transform shadow-sm">
                                                    <Image src={item.icon} alt={item.company} width={22} height={22} className="object-contain" />
                                                </div>
                                                <div>
                                                    <h4 className="text-base font-bold text-foreground leading-tight">{item.role}</h4>
                                                    <p className="text-xs text-muted-foreground font-medium mt-1">{item.company} • {item.location}</p>
                                                </div>
                                            </div>
                                            
                                            {/* Badge de Data com gradiente */}
                                            <div className="self-start sm:self-auto p-[1px] rounded-full transition-all duration-300 hover:bg-[linear-gradient(96.09deg,_#9282F8_12.17%,_#F3CA4D_90.71%)] hover:scale-[1.02]">
                                                <div className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-card border border-primary/10 text-primary group-hover:border-transparent transition-colors">
                                                    {item.startYear} — {item.endYear}
                                                </div>
                                            </div>
                                        </div>

                                        {/* Resumo Curto */}
                                        <p className="text-sm text-muted-foreground leading-relaxed sm:pl-14">
                                            {item.shortSummary}
                                        </p>

                                        {/* Tags de Habilidades com gradiente */}
                                        <div className="flex flex-wrap gap-1.5 sm:pl-14">
                                            {item.roles.map((tech, idx) => (
                                                <div 
                                                    key={idx}
                                                    className="p-[1px] rounded-md transition-all duration-300 hover:bg-[linear-gradient(96.09deg,_#9282F8_12.17%,_#F3CA4D_90.71%)] hover:scale-[1.05]"
                                                >
                                                    <span className="block px-2 py-0.5 rounded-[5px] text-[10px] font-semibold uppercase tracking-wide bg-card border border-primary/10 text-primary group-hover:border-transparent transition-colors">
                                                        {tech}
                                                    </span>
                                                </div>
                                            ))}
                                        </div>

                                        {/* Links Rápidos */}
                                        {item.projectLinks && (
                                            <div className="flex flex-wrap gap-2 sm:pl-14">
                                                {item.projectLinks.map((link, idx) => (
                                                    <div
                                                        key={idx}
                                                        className="p-[1px] rounded transition-all duration-300 hover:bg-[linear-gradient(96.09deg,_#9282F8_12.17%,_#F3CA4D_90.71%)] hover:scale-[1.02]"
                                                    >
                                                        <a 
                                                            href={link.url} 
                                                            target="_blank" 
                                                            rel="noopener noreferrer" 
                                                            className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-tight text-foreground/80 bg-card border border-primary/10 rounded px-2.5 py-1 hover:border-transparent transition-colors"
                                                        >
                                                            {link.icon} {link.label}
                                                        </a>
                                                    </div>
                                                ))}
                                            </div>
                                        )}

                                        {/* Detalhes Expandidos (Padrão STAR) */}
                                        <div className={`sm:pl-14 overflow-hidden transition-all duration-500 ease-in-out ${expandedId === item.id ? 'max-h-[1400px] opacity-100 mt-2' : 'max-h-0 opacity-0'}`}>
                                            <div className="grid gap-5 border-l-2 border-primary/20 pl-4 sm:pl-6 py-2 bg-primary/[0.02] dark:bg-primary/[0.05] rounded-r-xl">
                                                <div>
                                                    <div className="flex items-center gap-2 text-xs font-bold text-primary uppercase mb-1 tracking-wider">
                                                        <Rocket size={14} /> Situação
                                                    </div>
                                                    <p className="text-sm text-muted-foreground leading-relaxed">{item.fullDetails.situacao}</p>
                                                </div>

                                                <div>
                                                    <div className="flex items-center gap-2 text-xs font-bold text-primary uppercase mb-1 tracking-wider">
                                                        <Target size={14} /> Tarefa
                                                    </div>
                                                    <p className="text-sm text-muted-foreground leading-relaxed">{item.fullDetails.tarefa}</p>
                                                </div>

                                                <div>
                                                    <div className="flex items-center gap-2 text-xs font-bold text-primary uppercase mb-1 tracking-wider">
                                                        <Wrench size={14} /> Ações
                                                    </div>
                                                    <ul className="space-y-2.5 mt-1.5">
                                                        {item.fullDetails.acoes.map((acao, idx) => (
                                                            <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2.5 leading-relaxed">
                                                                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                                                                <span>{acao}</span>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>

                                                <div>
                                                    <div className="flex items-center gap-2 text-xs font-bold text-primary uppercase mb-1 tracking-wider">
                                                        <Award size={14} /> Resultados
                                                    </div>
                                                    <p className="text-sm text-foreground font-medium italic leading-relaxed">{item.fullDetails.resultados}</p>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Botão de Expansão */}
                                        <button 
                                            onClick={() => toggleExpand(item.id)}
                                            className="sm:ml-14 w-fit flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary hover:opacity-80 transition-opacity mt-1 cursor-pointer"
                                        >
                                            {expandedId === item.id ? "Recolher detalhes" : "Ver detalhes da experiência"}
                                            <ChevronDown size={14} className={`transition-transform duration-300 ${expandedId === item.id ? "rotate-180" : ""}`} />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Experience;